'use client';

import React, { useState, useEffect } from 'react';
import { checkIfIngredientExists } from '@/lib/db/normalizer';
import type { Ingredient } from '@/lib/db/indexedDB';

export interface ParsedIngredient {
  name: string;
  quantity?: string;
  context?: string;
  fullText: string;
}

interface IngredientReviewItem extends ParsedIngredient {
  id: string;
  isNew: boolean;
  existingIngredient?: Ingredient;
  selected: boolean;
  editedName?: string;
  editedQuantity?: string;
  editedContext?: string;
  category?: string;
}

interface BatchIngredientReviewProps {
  ingredients: ParsedIngredient[];
  onSave: (selectedIngredients: IngredientReviewItem[]) => void;
  onCancel: () => void;
}

export default function BatchIngredientReview({
  ingredients,
  onSave,
  onCancel,
}: BatchIngredientReviewProps) {
  const [reviewItems, setReviewItems] = useState<IngredientReviewItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkIngredients = async () => {
      setLoading(true);

      const items: IngredientReviewItem[] = await Promise.all(
        ingredients.map(async (ing, index) => {
          const existing = await checkIfIngredientExists(ing.name);

          return {
            ...ing,
            id: `ing-${index}`,
            isNew: !existing,
            existingIngredient: existing || undefined,
            selected: true, // Por defecto, todos seleccionados
            editedName: ing.name,
            editedQuantity: ing.quantity,
            editedContext: ing.context,
            category: existing?.category || 'Otros',
          };
        })
      );

      setReviewItems(items);
      setLoading(false);
    };

    checkIngredients();
  }, [ingredients]);

  const handleToggleSelect = (id: string) => {
    setReviewItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const handleEditName = (id: string, value: string) => {
    setReviewItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, editedName: value } : item
      )
    );
  };

  const handleEditQuantity = (id: string, value: string) => {
    setReviewItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, editedQuantity: value } : item
      )
    );
  };

  const handleEditContext = (id: string, value: string) => {
    setReviewItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, editedContext: value } : item
      )
    );
  };

  const handleSave = () => {
    const selected = reviewItems.filter((item) => item.selected && item.isNew);
    onSave(selected);
  };

  const handleSelectAll = () => {
    setReviewItems((items) => items.map((item) => ({ ...item, selected: true })));
  };

  const handleDeselectAll = () => {
    setReviewItems((items) => items.map((item) => ({ ...item, selected: false })));
  };

  const selectedCount = reviewItems.filter((item) => item.selected).length;
  const newCount = reviewItems.filter((item) => item.isNew).length;
  const existingCount = reviewItems.length - newCount;

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
            <span className="ml-4 text-gray-600">
              Verificando ingredientes en la base de datos...
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
        <h2 className="text-2xl font-bold mb-2 text-gray-900">
          Revisar Ingredientes Detectados
        </h2>
        <p className="text-gray-700 mb-6 text-lg">
          Revisa los ingredientes extraídos del texto. Puedes editarlos antes de
          guardar.
        </p>

        {/* Estadísticas */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-blue-600">
              {reviewItems.length}
            </div>
            <div className="text-sm text-blue-700">Total Detectados</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-green-600">{newCount}</div>
            <div className="text-sm text-green-700">Nuevos</div>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-yellow-600">
              {existingCount}
            </div>
            <div className="text-sm text-yellow-700">Ya en Base</div>
          </div>
        </div>

        {/* Botones de selección */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={handleSelectAll}
            className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm"
          >
            Seleccionar Todos
          </button>
          <button
            onClick={handleDeselectAll}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
          >
            Deseleccionar Todos
          </button>
        </div>

        {/* Tabla de ingredientes */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b-2 border-gray-300">
                <th className="p-3 text-left text-sm font-semibold">Sel.</th>
                <th className="p-3 text-left text-sm font-semibold">Estado</th>
                <th className="p-3 text-left text-sm font-semibold">Nombre</th>
                <th className="p-3 text-left text-sm font-semibold">Cantidad</th>
                <th className="p-3 text-left text-sm font-semibold">Contexto</th>
                <th className="p-3 text-left text-sm font-semibold">Categoría</th>
              </tr>
            </thead>
            <tbody>
              {reviewItems.map((item) => (
                <tr
                  key={item.id}
                  className={`border-b border-gray-200 ${
                    !item.selected ? 'opacity-50' : ''
                  } ${item.isNew ? 'bg-green-50' : 'bg-yellow-50'}`}
                >
                  {/* Checkbox */}
                  <td className="p-3">
                    <input
                      type="checkbox"
                      checked={item.selected}
                      onChange={() => handleToggleSelect(item.id)}
                      disabled={!item.isNew}
                      className="w-5 h-5 cursor-pointer"
                    />
                  </td>

                  {/* Estado */}
                  <td className="p-3">
                    {item.isNew ? (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        ✓ Nuevo
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        En Base
                      </span>
                    )}
                  </td>

                  {/* Nombre */}
                  <td className="p-3">
                    {item.isNew ? (
                      <input
                        type="text"
                        value={item.editedName || ''}
                        onChange={(e) => handleEditName(item.id, e.target.value)}
                        className="w-full px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 text-sm"
                      />
                    ) : (
                      <div>
                        <div className="font-medium">{item.editedName}</div>
                        {item.existingIngredient && (
                          <div className="text-xs text-gray-500">
                            (guardado como: {item.existingIngredient.displayName})
                          </div>
                        )}
                      </div>
                    )}
                  </td>

                  {/* Cantidad */}
                  <td className="p-3">
                    {item.isNew ? (
                      <input
                        type="text"
                        value={item.editedQuantity || ''}
                        onChange={(e) => handleEditQuantity(item.id, e.target.value)}
                        placeholder="Opcional"
                        className="w-full px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 text-sm"
                      />
                    ) : (
                      <span className="text-sm text-gray-600">
                        {item.editedQuantity || '-'}
                      </span>
                    )}
                  </td>

                  {/* Contexto */}
                  <td className="p-3">
                    {item.isNew ? (
                      <input
                        type="text"
                        value={item.editedContext || ''}
                        onChange={(e) => handleEditContext(item.id, e.target.value)}
                        placeholder="Opcional"
                        className="w-full px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 text-sm"
                      />
                    ) : (
                      <span className="text-sm text-gray-600">
                        {item.editedContext || '-'}
                      </span>
                    )}
                  </td>

                  {/* Categoría */}
                  <td className="p-3">
                    <span className="text-sm text-gray-600">{item.category}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Información */}
        {existingCount > 0 && (
          <div className="mt-4 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
            <p className="text-sm text-yellow-700">
              <strong>Nota:</strong> Los ingredientes marcados como "En Base" no
              se guardarán nuevamente porque ya existen en tu base de datos.
            </p>
          </div>
        )}

        {/* Botones de acción */}
        <div className="flex gap-4 mt-6">
          <button
            onClick={handleSave}
            disabled={selectedCount === 0 || newCount === 0}
            className={`flex-1 px-6 py-3 rounded-lg font-medium transition-colors ${
              selectedCount === 0 || newCount === 0
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-green-500 text-white hover:bg-green-600'
            }`}
          >
            Guardar Seleccionados ({selectedCount > 0 ? selectedCount : 0} nuevo
            {selectedCount !== 1 ? 's' : ''})
          </button>
          <button
            onClick={onCancel}
            className="flex-1 bg-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-400 transition-colors font-medium"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
