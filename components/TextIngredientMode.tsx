'use client';

import React, { useState } from 'react';
import LoadingSpinner from './LoadingSpinner';
import BatchIngredientReview, {
  type ParsedIngredient,
} from './BatchIngredientReview';
import { addIngredient } from '@/lib/db/indexedDB';
import { normalizeName, generateAutomaticSynonyms } from '@/lib/db/normalizer';

type TextModeState =
  | { type: 'idle' }
  | { type: 'analyzing'; text: string }
  | { type: 'reviewing'; ingredients: ParsedIngredient[] }
  | { type: 'success'; savedCount: number }
  | { type: 'error'; message: string };

export default function TextIngredientMode() {
  const [state, setState] = useState<TextModeState>({ type: 'idle' });
  const [inputText, setInputText] = useState('');

  const handleAnalyze = async () => {
    if (!inputText.trim()) {
      setState({
        type: 'error',
        message: 'Por favor, ingresa texto para analizar',
      });
      return;
    }

    setState({ type: 'analyzing', text: inputText });

    try {
      const response = await fetch('/api/parse-recipe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: inputText }),
      });

      if (!response.ok) {
        throw new Error('Error al procesar el texto');
      }

      const data = await response.json();

      if (!data.ingredients || data.ingredients.length === 0) {
        setState({
          type: 'error',
          message: 'No se encontraron ingredientes en el texto',
        });
        return;
      }

      setState({ type: 'reviewing', ingredients: data.ingredients });
    } catch (error) {
      console.error('Error analyzing text:', error);
      setState({
        type: 'error',
        message: 'Error al analizar el texto. Por favor, intenta de nuevo.',
      });
    }
  };

  const handleSave = async (selectedIngredients: any[]) => {
    try {
      let savedCount = 0;

      for (const item of selectedIngredients) {
        const normalizedName = normalizeName(item.editedName || item.name);

        await addIngredient({
          normalizedName,
          displayName: item.editedName || item.name,
          synonyms: generateAutomaticSynonyms(item.editedName || item.name),
          category: item.category || 'Otros',
          metadata: {
            quantity: item.editedQuantity || item.quantity,
            context: item.editedContext || item.context,
          },
        });

        savedCount++;
      }

      setState({ type: 'success', savedCount });
    } catch (error) {
      console.error('Error saving ingredients:', error);
      setState({
        type: 'error',
        message: 'Error al guardar los ingredientes. Por favor, intenta de nuevo.',
      });
    }
  };

  const handleCancel = () => {
    setState({ type: 'idle' });
  };

  const handleReset = () => {
    setState({ type: 'idle' });
    setInputText('');
  };

  // Estado inicial
  if (state.type === 'idle') {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 mb-6 border border-purple-200 shadow-md">
          <h2 className="text-2xl font-bold text-purple-900 mb-2">
            📝 Procesar Texto
          </h2>
          <p className="text-purple-800 text-lg">
            Pega una receta completa o una lista de ingredientes para extraerlos
            automáticamente
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
          <label className="block text-sm font-bold text-gray-900 mb-2">
            Pega tu receta o lista de ingredientes aquí:
          </label>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ejemplo:&#10;&#10;Ingredientes:&#10;- 2 tazas de harina&#10;- 3 huevos&#10;- 1 taza de azúcar&#10;- 1/2 taza de aceite&#10;- 1 cucharadita de vainilla&#10;&#10;O pega una receta completa..."
            className="w-full h-64 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none font-mono text-sm text-gray-900 bg-gray-50"
          />

          <button
            onClick={handleAnalyze}
            disabled={!inputText.trim()}
            className={`w-full mt-4 px-6 py-3 rounded-lg font-medium transition-colors ${
              !inputText.trim()
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-purple-500 text-white hover:bg-purple-600'
            }`}
          >
            Analizar Ingredientes
          </button>
        </div>

        <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded shadow-sm">
          <h3 className="font-bold text-blue-900 mb-2">Cómo funciona:</h3>
          <ol className="list-decimal list-inside space-y-1 text-blue-800 text-sm font-medium">
            <li>
              Pega el texto de tu receta o lista de ingredientes en el cuadro
            </li>
            <li>
              La IA extraerá automáticamente todos los ingredientes con sus
              cantidades y contexto
            </li>
            <li>
              Podrás revisar cada ingrediente detectado y editarlo si es necesario
            </li>
            <li>
              El sistema verificará cuáles ya están en tu base de datos
            </li>
            <li>Solo se guardarán los ingredientes nuevos que selecciones</li>
          </ol>
        </div>

        {/* Ejemplos */}
        <div className="mt-6">
          <h3 className="font-semibold text-gray-700 mb-3">
            Ejemplos de formatos aceptados:
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <h4 className="font-medium text-gray-700 mb-2 text-sm">
                Lista simple:
              </h4>
              <pre className="text-xs text-gray-600 whitespace-pre-wrap">
                {`- Tomates
- Cebollas
- Ajo
- Cilantro`}
              </pre>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <h4 className="font-medium text-gray-700 mb-2 text-sm">
                Con cantidades:
              </h4>
              <pre className="text-xs text-gray-600 whitespace-pre-wrap">
                {`- 2 tazas de harina
- 500g de azúcar
- 3 huevos
- 1 cucharadita de sal`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Estado de análisis
  if (state.type === 'analyzing') {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <LoadingSpinner message="Analizando texto y extrayendo ingredientes..." />
          <p className="text-center text-sm text-gray-500 mt-4">
            Esto puede tomar unos segundos...
          </p>
        </div>
      </div>
    );
  }

  // Estado de revisión
  if (state.type === 'reviewing') {
    return (
      <BatchIngredientReview
        ingredients={state.ingredients}
        onSave={handleSave}
        onCancel={handleCancel}
      />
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
              Ingredientes Guardados
            </h2>
          </div>
          <p className="text-green-700 mb-4">
            Se han guardado exitosamente{' '}
            <strong>{state.savedCount} ingrediente{state.savedCount !== 1 ? 's' : ''}</strong> en tu base de datos.
          </p>

          <button
            onClick={handleReset}
            className="w-full bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors font-medium"
          >
            Procesar otro texto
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
