'use client';

import React from 'react';

export type AppMode = 'recognition' | 'add' | 'text';

interface ModeSelectorProps {
  onSelectMode: (mode: AppMode) => void;
}

export default function ModeSelector({ onSelectMode }: ModeSelectorProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full p-8 border-2 border-gray-100">
        <h2 className="text-3xl font-bold text-center mb-2 text-gray-900">
          Selecciona un Modo
        </h2>
        <p className="text-center text-gray-700 mb-8 text-lg">
          Elige cómo quieres trabajar con tus ingredientes
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Modo Reconocimiento */}
          <button
            onClick={() => onSelectMode('recognition')}
            className="group relative bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
          >
            <div className="flex flex-col items-center space-y-4">
              <div className="text-6xl">📸</div>
              <h3 className="text-xl font-bold">Reconocimiento</h3>
              <p className="text-sm text-blue-100 text-center">
                Analiza imágenes de ingredientes y obtén información detallada
              </p>
            </div>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300"></div>
          </button>

          {/* Modo Agregar */}
          <button
            onClick={() => onSelectMode('add')}
            className="group relative bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
          >
            <div className="flex flex-col items-center space-y-4">
              <div className="text-6xl">➕</div>
              <h3 className="text-xl font-bold">Agregar a Base</h3>
              <p className="text-sm text-green-100 text-center">
                Añade nuevos ingredientes a tu base de datos personal
              </p>
            </div>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300"></div>
          </button>

          {/* Modo Texto */}
          <button
            onClick={() => onSelectMode('text')}
            className="group relative bg-gradient-to-br from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
          >
            <div className="flex flex-col items-center space-y-4">
              <div className="text-6xl">📝</div>
              <h3 className="text-xl font-bold">Procesar Texto</h3>
              <p className="text-sm text-purple-100 text-center">
                Extrae ingredientes de recetas o listas de texto
              </p>
            </div>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300"></div>
          </button>
        </div>

        <div className="mt-8 text-center text-sm text-gray-600 bg-blue-50 rounded-lg p-4 border border-blue-200">
          <p className="font-medium">💡 Puedes cambiar de modo en cualquier momento usando el botón "Cambiar Modo"</p>
        </div>
      </div>
    </div>
  );
}
