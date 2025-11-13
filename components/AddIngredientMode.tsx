'use client';

import React, { useState } from 'react';
import ImageUploader from './ImageUploader';
import LoadingSpinner from './LoadingSpinner';
import IngredientConfirmationForm from './IngredientConfirmationForm';
import { recognizeFood } from '@/lib/foodRecognition';
import { addIngredient, type Ingredient } from '@/lib/db/indexedDB';
import { checkIfIngredientExists, normalizeName, generateAutomaticSynonyms } from '@/lib/db/normalizer';

type AddIngredientState =
  | { type: 'idle' }
  | { type: 'analyzing' }
  | { type: 'duplicate'; existingIngredient: Ingredient }
  | { type: 'confirming'; detectedData: any }
  | { type: 'success'; ingredient: Ingredient }
  | { type: 'error'; message: string };

export default function AddIngredientMode() {
  const [state, setState] = useState<AddIngredientState>({ type: 'idle' });

  const handleImageSelect = async (file: File) => {
    const imageUrl = URL.createObjectURL(file);
    setState({ type: 'analyzing' });

    try {
      // Crear elemento de imagen para análisis
      const img = new Image();
      img.src = imageUrl;

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });

      // Analizar la imagen usando la API
      const results = await recognizeFood(img);

      if (results.length === 0) {
        setState({
          type: 'error',
          message: 'No se pudo detectar ningún ingrediente en la imagen',
        });
        return;
      }

      // Tomar el primer resultado (más probable)
      const detected = results[0];

      // Usar el nombre en español como nombre principal
      const detectedName = detected.foodNameEs || detected.foodName || detected.name || 'Ingrediente desconocido';

      // Verificar si el ingrediente ya existe
      const existingIngredient = await checkIfIngredientExists(detectedName);

      if (existingIngredient) {
        setState({
          type: 'duplicate',
          existingIngredient,
        });
        return;
      }

      // Obtener peso estimado como número
      const weightValue = detected.estimatedWeight?.weight;

      // Combinar sinónimos de la API con los generados automáticamente
      const apiSynonyms = detected.synonyms || [];
      const autoSynonyms = generateAutomaticSynonyms(detectedName);
      const allSynonyms = Array.from(new Set([...apiSynonyms, ...autoSynonyms]));

      // Preparar datos para confirmación
      const detectedData = {
        displayName: detectedName,
        category: detected.category || 'Otros',
        metadata: {
          estimatedWeight: weightValue,
          calories: detected.estimatedCalories,
          brand: detected.brand,
        },
        synonyms: allSynonyms,
      };

      setState({ type: 'confirming', detectedData });
    } catch (error) {
      console.error('Error analyzing image:', error);
      setState({
        type: 'error',
        message: 'Error al analizar la imagen. Por favor, intenta de nuevo.',
      });
    }
  };

  const handleConfirm = async (data: any) => {
    try {
      const normalizedName = normalizeName(data.displayName);

      const newIngredient = await addIngredient({
        normalizedName,
        displayName: data.displayName,
        synonyms: data.synonyms || [],
        category: data.category,
        metadata: data.metadata,
      });

      setState({ type: 'success', ingredient: newIngredient });
    } catch (error) {
      console.error('Error saving ingredient:', error);
      setState({
        type: 'error',
        message: 'Error al guardar el ingrediente. Por favor, intenta de nuevo.',
      });
    }
  };

  const handleCancel = () => {
    setState({ type: 'idle' });
  };

  const handleReset = () => {
    setState({ type: 'idle' });
  };

  // Estado inicial
  if (state.type === 'idle') {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 mb-6 border border-green-200 shadow-md">
          <h2 className="text-2xl font-bold text-green-900 mb-2">
            ➕ Agregar Ingrediente
          </h2>
          <p className="text-green-800 text-lg">
            Toma o sube una foto de un ingrediente para agregarlo a tu base de
            datos personal
          </p>
        </div>

        <ImageUploader onImageSelect={handleImageSelect} />

        <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded shadow-sm">
          <h3 className="font-bold text-blue-900 mb-2">Cómo funciona:</h3>
          <ol className="list-decimal list-inside space-y-1 text-blue-800 text-sm font-medium">
            <li>Sube o toma una foto del ingrediente</li>
            <li>La IA lo analizará automáticamente</li>
            <li>Verifica si ya existe en tu base de datos</li>
            <li>Si es nuevo, podrás revisar y editar la información</li>
            <li>Guárdalo en tu base de datos personal</li>
          </ol>
        </div>
      </div>
    );
  }

  // Estado de análisis
  if (state.type === 'analyzing') {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <LoadingSpinner message="Analizando ingrediente..." />
        </div>
      </div>
    );
  }

  // Estado de duplicado detectado
  if (state.type === 'duplicate') {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-4xl">⚠️</span>
            <h2 className="text-2xl font-bold text-yellow-800">
              Ingrediente Ya Existe
            </h2>
          </div>
          <p className="text-yellow-700 mb-4">
            Este ingrediente ya está en tu base de datos:
          </p>

          <div className="bg-white rounded-lg p-4 shadow">
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {state.existingIngredient.displayName}
            </h3>
            <p className="text-sm text-gray-600 mb-1">
              <strong>Categoría:</strong> {state.existingIngredient.category}
            </p>
            {state.existingIngredient.metadata.estimatedWeight && (
              <p className="text-sm text-gray-600 mb-1">
                <strong>Peso:</strong>{' '}
                {state.existingIngredient.metadata.estimatedWeight}g
              </p>
            )}
            {state.existingIngredient.synonyms.length > 0 && (
              <div className="mt-2">
                <p className="text-sm text-gray-600 mb-1">
                  <strong>Sinónimos:</strong>
                </p>
                <div className="flex flex-wrap gap-1">
                  {state.existingIngredient.synonyms.map((syn, i) => (
                    <span
                      key={i}
                      className="text-xs bg-gray-200 px-2 py-1 rounded text-gray-900"
                    >
                      {syn}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <button
          onClick={handleReset}
          className="w-full bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors font-medium"
        >
          Intentar con otro ingrediente
        </button>
      </div>
    );
  }

  // Estado de confirmación
  if (state.type === 'confirming') {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <IngredientConfirmationForm
          initialData={state.detectedData}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
          showImage={false}
        />
      </div>
    );
  }

  // Estado de éxito
  if (state.type === 'success') {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-green-50 border-2 border-green-400 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-4xl">✅</span>
            <h2 className="text-2xl font-bold text-green-800">
              Ingrediente Guardado
            </h2>
          </div>
          <p className="text-green-700 mb-4">
            <strong>{state.ingredient.displayName}</strong> se ha agregado
            exitosamente a tu base de datos.
          </p>

          <div className="bg-white rounded-lg p-4 shadow mb-4">
            <p className="text-sm text-gray-600 mb-1">
              <strong>Categoría:</strong> {state.ingredient.category}
            </p>
            {state.ingredient.metadata.estimatedWeight && (
              <p className="text-sm text-gray-600 mb-1">
                <strong>Peso:</strong>{' '}
                {state.ingredient.metadata.estimatedWeight}g
              </p>
            )}
            {state.ingredient.synonyms.length > 0 && (
              <div className="mt-2">
                <p className="text-sm text-gray-600 mb-1">
                  <strong>Sinónimos:</strong>
                </p>
                <div className="flex flex-wrap gap-1">
                  {state.ingredient.synonyms.map((syn, i) => (
                    <span
                      key={i}
                      className="text-xs bg-gray-200 px-2 py-1 rounded text-gray-900"
                    >
                      {syn}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleReset}
            className="w-full bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors font-medium"
          >
            Agregar otro ingrediente
          </button>
        </div>
      </div>
    );
  }

  // Estado de error
  if (state.type === 'error') {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-red-50 border-2 border-red-400 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-4xl">❌</span>
            <h2 className="text-2xl font-bold text-red-800">Error</h2>
          </div>
          <p className="text-red-700 mb-4">{state.message}</p>
          <button
            onClick={handleReset}
            className="w-full bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-colors font-medium"
          >
            Intentar de nuevo
          </button>
        </div>
      </div>
    );
  }

  return null;
}
