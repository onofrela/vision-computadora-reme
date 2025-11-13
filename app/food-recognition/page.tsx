'use client';

import { useState, useEffect } from 'react';
import ModeSelector, { type AppMode } from '@/components/ModeSelector';
import ImageUploader from '@/components/ImageUploader';
import FoodRecognitionResult from '@/components/FoodRecognitionResult';
import LoadingSpinner from '@/components/LoadingSpinner';
import AddIngredientMode from '@/components/AddIngredientMode';
import TextIngredientMode from '@/components/TextIngredientMode';
import IngredientDatabase from '@/components/IngredientDatabase';
import {
  loadModel,
  recognizeFood,
  fileToImageElement,
  RecognitionResult,
} from '@/lib/foodRecognition';

type RecognitionState =
  | { type: 'initial' }
  | { type: 'loading-model' }
  | { type: 'ready' }
  | { type: 'analyzing'; imageUrl: string }
  | { type: 'results'; imageUrl: string; results: RecognitionResult[] }
  | { type: 'error'; message: string };

export default function FoodRecognitionPage() {
  const [selectedMode, setSelectedMode] = useState<AppMode | null>(null);
  const [showDatabase, setShowDatabase] = useState(false);
  const [recognitionState, setRecognitionState] = useState<RecognitionState>({
    type: 'initial',
  });

  // Cargar modelo al montar el componente
  useEffect(() => {
    const initModel = async () => {
      setRecognitionState({ type: 'loading-model' });
      try {
        await loadModel();
        setRecognitionState({ type: 'ready' });
      } catch (error) {
        console.error('Error al cargar el modelo:', error);
        setRecognitionState({
          type: 'error',
          message:
            'Error al cargar el modelo de reconocimiento. Por favor, recarga la página.',
        });
      }
    };

    initModel();
  }, []);

  const handleImageSelect = async (file: File, previewUrl: string) => {
    setRecognitionState({ type: 'analyzing', imageUrl: previewUrl });

    try {
      const imageElement = await fileToImageElement(file);
      const results = await recognizeFood(imageElement);
      setRecognitionState({ type: 'results', imageUrl: previewUrl, results });
    } catch (error) {
      console.error('Error al analizar la imagen:', error);
      setRecognitionState({
        type: 'error',
        message:
          'Error al analizar la imagen. Por favor, intenta con otra imagen.',
      });
    }
  };

  const handleReset = () => {
    setRecognitionState({ type: 'ready' });
  };

  const handleModeChange = () => {
    setSelectedMode(null);
    setRecognitionState({ type: 'ready' });
  };

  // Mostrar modal de selección de modo si no se ha seleccionado uno
  if (selectedMode === null && !showDatabase) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-gray-50 py-8 px-4">
        <ModeSelector onSelectMode={setSelectedMode} />
      </div>
    );
  }

  // Mostrar visor de base de datos
  if (showDatabase) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-gray-50 py-8 px-4">
        {/* Header con botón de volver */}
        <div className="max-w-6xl mx-auto mb-6">
          <button
            onClick={() => setShowDatabase(false)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors shadow-md font-medium"
          >
            ← Volver
          </button>
        </div>
        <IngredientDatabase />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header con controles */}
        <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
          <div className="flex gap-2">
            <button
              onClick={handleModeChange}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium shadow-md"
            >
              Cambiar Modo
            </button>
            <button
              onClick={() => setShowDatabase(true)}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm font-medium shadow-md"
            >
              🗄️ Ver Base de Datos
            </button>
          </div>

          {/* Indicador de modo actual */}
          <div className="bg-white rounded-lg shadow-md px-4 py-2 border border-gray-200">
            <span className="text-sm text-gray-600">Modo actual: </span>
            <span className="font-bold text-gray-900">
              {selectedMode === 'recognition' && '📸 Reconocimiento'}
              {selectedMode === 'add' && '➕ Agregar'}
              {selectedMode === 'text' && '📝 Texto'}
            </span>
          </div>
        </div>

        {/* Contenido según el modo seleccionado */}
        {selectedMode === 'recognition' && (
          <div>
            {/* Header del modo */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Reconocimiento de Alimentos
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Sube una imagen de alimentos y obtén un análisis detallado con
                descripción, ingredientes visibles, peso estimado y más.
              </p>
            </div>

            {/* Estados del reconocimiento */}
            {recognitionState.type === 'initial' && (
              <div className="text-center py-12">
                <LoadingSpinner message="Inicializando..." size="lg" />
              </div>
            )}

            {recognitionState.type === 'loading-model' && (
              <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
                <LoadingSpinner
                  message="Preparando sistema de análisis con Qwen VL..."
                  size="lg"
                />
                <p className="text-sm text-gray-500 text-center mt-4">
                  Conectando con LM Studio API local
                </p>
              </div>
            )}

            {recognitionState.type === 'ready' && (
              <div>
                <ImageUploader onImageSelect={handleImageSelect} />

                {/* Información adicional */}
                <div className="mt-8 max-w-2xl mx-auto">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-blue-900 mb-3">
                      Consejos para mejores resultados:
                    </h3>
                    <ul className="space-y-2 text-sm text-blue-800">
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Asegúrate de que el alimento esté bien iluminado</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Centra el alimento en la imagen</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>
                          Evita fondos muy complejos o con mucho ruido visual
                        </span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>
                          Para mejor estimación de peso, incluye un objeto de
                          referencia conocido
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {recognitionState.type === 'analyzing' && (
              <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
                <div className="mb-6">
                  <img
                    src={recognitionState.imageUrl}
                    alt="Imagen a analizar"
                    className="w-full h-auto rounded-lg"
                  />
                </div>
                <LoadingSpinner
                  message="Analizando imagen con modelo Qwen VL... Esto puede tomar unos momentos."
                  size="lg"
                />
              </div>
            )}

            {recognitionState.type === 'results' && (
              <FoodRecognitionResult
                imageUrl={recognitionState.imageUrl}
                results={recognitionState.results}
                onReset={handleReset}
              />
            )}

            {recognitionState.type === 'error' && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-8 max-w-2xl mx-auto text-center">
                <p className="text-lg text-red-800 mb-4">
                  ❌ {recognitionState.message}
                </p>
                <button
                  onClick={handleReset}
                  className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors"
                >
                  Intentar de nuevo
                </button>
              </div>
            )}
          </div>
        )}

        {/* Modo Agregar Ingredientes */}
        {selectedMode === 'add' && <AddIngredientMode />}

        {/* Modo Texto */}
        {selectedMode === 'text' && <TextIngredientMode />}
      </div>
    </div>
  );
}
