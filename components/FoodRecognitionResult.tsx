"use client";

import { RecognitionResult } from "@/lib/foodRecognition";

interface FoodRecognitionResultProps {
  imageUrl: string;
  results: RecognitionResult[];
  onReset: () => void;
}

export default function FoodRecognitionResult({
  imageUrl,
  results,
  onReset,
}: FoodRecognitionResultProps) {

  if (results.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-8 text-center">
        <p className="text-lg text-yellow-800 dark:text-yellow-200 mb-4">
          ⚠️ No se detectaron alimentos en la imagen
        </p>
        <p className="text-sm text-yellow-600 dark:text-yellow-300 mb-6">
          Intenta con una imagen más clara o con alimentos más visibles
        </p>
        <button
          onClick={onReset}
          className="px-6 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-medium transition-colors"
        >
          Intentar de nuevo
        </button>
      </div>
    );
  }

  const mainResult = results[0];

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Imagen analizada */}
      <div className="mb-6 relative">
        <img
          src={imageUrl}
          alt="Alimento analizado"
          className="w-full h-auto rounded-lg shadow-lg border border-gray-200 dark:border-gray-700"
        />
      </div>

      {/* Resultado principal */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-4 border border-gray-200 dark:border-gray-700">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {mainResult.foodNameEs}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {mainResult.foodName}
            </p>
          </div>
          <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm font-semibold">
            {mainResult.confidence}% confianza
          </span>
        </div>

        {/* Descripción detallada del modelo */}
        {mainResult.description && (
          <div className="mb-4 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800">
            <h4 className="text-sm font-semibold text-indigo-900 dark:text-indigo-200 mb-2">
              📝 Análisis Detallado
            </h4>
            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
              {mainResult.description}
            </p>
          </div>
        )}

        {/* Ingredientes visibles */}
        {mainResult.ingredients && mainResult.ingredients.length > 0 && (
          <div className="mb-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
            <h4 className="text-sm font-semibold text-green-900 dark:text-green-200 mb-2">
              🥗 Ingredientes Visibles
            </h4>
            <ul className="list-disc list-inside space-y-1">
              {mainResult.ingredients.map((ingredient, idx) => (
                <li key={idx} className="text-gray-700 dark:text-gray-300">
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Marca del producto */}
        {mainResult.brand && (
          <div className="mb-4 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
            <h4 className="text-sm font-semibold text-orange-900 dark:text-orange-200 mb-1">
              🏷️ Marca Identificada
            </h4>
            <p className="text-lg font-bold text-orange-700 dark:text-orange-300">
              {mainResult.brand}
            </p>
          </div>
        )}

        {/* Información de peso */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
            <p className="text-sm text-blue-600 dark:text-blue-400 mb-1">
              ⚖️ Peso Estimado
            </p>
            <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">
              {mainResult.estimatedWeight.weight}
              <span className="text-lg ml-1">
                {mainResult.estimatedWeight.unit}
              </span>
            </p>
            <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
              Rango: {mainResult.estimatedWeight.min}-
              {mainResult.estimatedWeight.max}g
            </p>
          </div>

          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
            <p className="text-sm text-purple-600 dark:text-purple-400 mb-1">
              📂 Categoría
            </p>
            <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">
              {mainResult.category}
            </p>
          </div>
        </div>

        {/* Nota informativa */}
        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3 mb-4">
          <p className="text-xs text-gray-600 dark:text-gray-400">
            ℹ️ Análisis realizado con modelo de visión Qwen VL mediante LM Studio.
            Las estimaciones son aproximadas y pueden variar según el contexto de la imagen.
          </p>
        </div>
      </div>

      {/* Otros resultados detectados */}
      {results.length > 1 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-4 border border-gray-200 dark:border-gray-700">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            Otros objetos detectados
          </h4>
          <div className="space-y-2">
            {results.slice(1).map((result, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {result.foodNameEs}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    ~{result.estimatedWeight.weight}g
                  </p>
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {result.confidence}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Botón para analizar otra imagen */}
      <button
        onClick={onReset}
        className="w-full px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors shadow-md"
      >
        Analizar otra imagen
      </button>
    </div>
  );
}
