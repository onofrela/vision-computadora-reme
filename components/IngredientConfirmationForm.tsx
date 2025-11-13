'use client';

import React, { useState } from 'react';
import type { Ingredient } from '@/lib/db/indexedDB';

interface IngredientData {
  displayName: string;
  category: string;
  metadata: {
    estimatedWeight?: number; // Peso en gramos
    calories?: string;
    brand?: string;
  };
  synonyms?: string[];
}

interface IngredientConfirmationFormProps {
  initialData: IngredientData;
  onConfirm: (data: IngredientData) => void;
  onCancel: () => void;
  showImage?: boolean;
}

const CATEGORIES = [
  'Verduras y Hortalizas',
  'Frutas',
  'Carnes y Proteínas',
  'Lácteos',
  'Granos y Cereales',
  'Harinas y Masas',
  'Condimentos y Especias',
  'Aceites y Grasas',
  'Endulzantes',
  'Frutos Secos y Semillas',
  'Bebidas',
  'Otros',
];

export default function IngredientConfirmationForm({
  initialData,
  onConfirm,
  onCancel,
  showImage = true,
}: IngredientConfirmationFormProps) {
  const [formData, setFormData] = useState<IngredientData>(initialData);
  const [newSynonym, setNewSynonym] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm(formData);
  };

  const handleAddSynonym = () => {
    if (newSynonym.trim()) {
      setFormData({
        ...formData,
        synonyms: [...(formData.synonyms || []), newSynonym.trim()],
      });
      setNewSynonym('');
    }
  };

  const handleRemoveSynonym = (index: number) => {
    const updatedSynonyms = [...(formData.synonyms || [])];
    updatedSynonyms.splice(index, 1);
    setFormData({ ...formData, synonyms: updatedSynonyms });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto border border-gray-200">
      <h2 className="text-2xl font-bold mb-4 text-gray-900">
        Confirmar Ingrediente
      </h2>
      <p className="text-gray-700 mb-6 text-lg">
        Revisa y edita la información del ingrediente antes de guardarlo
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Nombre del ingrediente */}
        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">
            Nombre del Ingrediente *
          </label>
          <input
            type="text"
            value={formData.displayName}
            onChange={(e) =>
              setFormData({ ...formData, displayName: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
            required
          />
        </div>

        {/* Categoría */}
        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">
            Categoría *
          </label>
          <select
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
            required
          >
            <option value="">Selecciona una categoría</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Metadatos en grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Peso estimado */}
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Peso Estimado (gramos)
            </label>
            <input
              type="number"
              step="0.1"
              value={formData.metadata.estimatedWeight || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  metadata: {
                    ...formData.metadata,
                    estimatedWeight: e.target.value ? parseFloat(e.target.value) : undefined,
                  },
                })
              }
              placeholder="ej: 200"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
            />
          </div>

          {/* Calorías */}
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Calorías
            </label>
            <input
              type="text"
              value={formData.metadata.calories || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  metadata: { ...formData.metadata, calories: e.target.value },
                })
              }
              placeholder="ej: 150 kcal"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
            />
          </div>

          {/* Marca */}
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Marca (opcional)
            </label>
            <input
              type="text"
              value={formData.metadata.brand || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  metadata: { ...formData.metadata, brand: e.target.value },
                })
              }
              placeholder="ej: Great Value"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
            />
          </div>
        </div>

        {/* Sinónimos */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            Sinónimos (opcionales)
          </label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={newSynonym}
              onChange={(e) => setNewSynonym(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddSynonym();
                }
              }}
              placeholder="Agregar sinónimo alternativo"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              type="button"
              onClick={handleAddSynonym}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Agregar
            </button>
          </div>

          {/* Lista de sinónimos */}
          {formData.synonyms && formData.synonyms.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {formData.synonyms.map((syn, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                >
                  {syn}
                  <button
                    type="button"
                    onClick={() => handleRemoveSynonym(index)}
                    className="hover:text-blue-900"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Botones de acción */}
        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            className="flex-1 bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors font-medium"
          >
            Guardar en Base de Datos
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-400 transition-colors font-medium"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
