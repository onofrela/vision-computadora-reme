'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  getAllIngredients,
  deleteIngredient,
  updateIngredient,
  exportIngredientsToJSON,
  importIngredientsFromJSON,
  type Ingredient,
} from '@/lib/db/indexedDB';
import IngredientSearch from './IngredientSearch';

export default function IngredientDatabase() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [filteredIngredients, setFilteredIngredients] = useState<Ingredient[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Ingredient>>({});
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [importing, setImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadIngredients();
  }, []);

  useEffect(() => {
    filterIngredients();
  }, [ingredients, selectedCategory]);

  const loadIngredients = async () => {
    setLoading(true);
    try {
      const data = await getAllIngredients();
      setIngredients(data);
    } catch (error) {
      console.error('Error loading ingredients:', error);
    }
    setLoading(false);
  };

  const filterIngredients = () => {
    if (selectedCategory === 'all') {
      setFilteredIngredients(ingredients);
    } else {
      setFilteredIngredients(
        ingredients.filter((ing) => ing.category === selectedCategory)
      );
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de que quieres eliminar este ingrediente?')) {
      return;
    }

    try {
      await deleteIngredient(id);
      await loadIngredients();
    } catch (error) {
      console.error('Error deleting ingredient:', error);
      alert('Error al eliminar el ingrediente');
    }
  };

  const handleEdit = (ingredient: Ingredient) => {
    setEditingId(ingredient.id);
    setEditForm(ingredient);
  };

  const handleSaveEdit = async () => {
    if (!editingId) return;

    try {
      await updateIngredient(editingId, editForm);
      await loadIngredients();
      setEditingId(null);
      setEditForm({});
    } catch (error) {
      console.error('Error updating ingredient:', error);
      alert('Error al actualizar el ingrediente');
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleSearchSelect = (ingredient: Ingredient) => {
    const element = document.getElementById(`ingredient-${ingredient.id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      element.classList.add('bg-blue-100');
      setTimeout(() => {
        element.classList.remove('bg-blue-100');
      }, 2000);
    }
  };

  const handleExport = async () => {
    try {
      const jsonData = await exportIngredientsToJSON();

      // Create a blob and download
      const blob = new Blob([jsonData], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `ingredientes-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      alert(`✓ ${ingredients.length} ingredientes exportados exitosamente`);
    } catch (error) {
      console.error('Error exporting ingredients:', error);
      alert('Error al exportar ingredientes');
    }
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setImporting(true);
    try {
      const text = await file.text();

      const replaceExisting = confirm(
        '¿Quieres reemplazar todos los ingredientes existentes?\n\n' +
        'Sí = Borra todo y carga los nuevos\n' +
        'No = Agrega a los existentes (se actualizarán duplicados por ID)'
      );

      const result = await importIngredientsFromJSON(text, replaceExisting);

      await loadIngredients();

      let message = `✓ ${result.success} ingredientes importados exitosamente`;
      if (result.errors.length > 0) {
        message += `\n\n⚠ ${result.errors.length} errores:\n${result.errors.slice(0, 5).join('\n')}`;
        if (result.errors.length > 5) {
          message += `\n... y ${result.errors.length - 5} más`;
        }
      }

      alert(message);
    } catch (error) {
      console.error('Error importing ingredients:', error);
      alert(`Error al importar: ${error instanceof Error ? error.message : 'Error desconocido'}`);
    } finally {
      setImporting(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const categories = Array.from(
    new Set(ingredients.map((ing) => ing.category))
  ).sort();

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            <span className="ml-4 text-gray-600">Cargando base de datos...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 mb-6 border border-blue-200 shadow-md">
        <h2 className="text-2xl font-bold text-blue-900 mb-2">
          🗄️ Base de Datos de Ingredientes
        </h2>
        <p className="text-blue-800 text-lg">
          Total de ingredientes guardados: <strong className="text-blue-900">{ingredients.length}</strong>
        </p>
      </div>

      {/* Botones de Exportar/Importar */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6 border border-gray-200">
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleExport}
            disabled={ingredients.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium"
          >
            <span>📥</span>
            Exportar a JSON
          </button>

          <button
            onClick={handleImportClick}
            disabled={importing}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium"
          >
            <span>📤</span>
            {importing ? 'Importando...' : 'Importar desde JSON'}
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImport}
            className="hidden"
          />
        </div>
        <p className="text-sm text-gray-600 mt-3">
          Exporta tus ingredientes a un archivo JSON para editarlos manualmente, o importa un archivo JSON existente.
        </p>
      </div>

      {/* Búsqueda */}
      <div className="mb-6">
        <IngredientSearch onSelect={handleSearchSelect} />
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6 border border-gray-200">
        <label className="block text-sm font-semibold text-gray-800 mb-2">
          Filtrar por categoría:
        </label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white text-gray-900 font-medium"
        >
          <option value="all">Todas las categorías ({ingredients.length})</option>
          {categories.map((cat) => {
            const count = ingredients.filter((ing) => ing.category === cat).length;
            return (
              <option key={cat} value={cat}>
                {cat} ({count})
              </option>
            );
          })}
        </select>
      </div>

      {/* Lista de ingredientes */}
      {filteredIngredients.length === 0 ? (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
          <p className="text-yellow-700">
            {selectedCategory === 'all'
              ? 'No hay ingredientes en la base de datos. Agrega algunos usando los modos de la aplicación.'
              : `No hay ingredientes en la categoría "${selectedCategory}".`}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredIngredients.map((ingredient) => (
            <div
              key={ingredient.id}
              id={`ingredient-${ingredient.id}`}
              className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
            >
              {/* Contenido */}
              <div className="p-4">
                {editingId === ingredient.id ? (
                  // Modo edición
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={editForm.displayName || ''}
                      onChange={(e) =>
                        setEditForm({ ...editForm, displayName: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      placeholder="Nombre"
                    />

                    <div className="flex gap-2">
                      <button
                        onClick={handleSaveEdit}
                        className="flex-1 bg-green-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-green-600"
                      >
                        Guardar
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="flex-1 bg-gray-300 text-gray-700 px-3 py-2 rounded-lg text-sm hover:bg-gray-400"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  // Modo visualización
                  <>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                      {ingredient.displayName}
                    </h3>

                    <div className="space-y-1 text-sm text-gray-600 mb-3">
                      <p>
                        <strong>Categoría:</strong> {ingredient.category}
                      </p>
                      {ingredient.metadata.estimatedWeight && (
                        <p>
                          <strong>Peso:</strong>{' '}
                          {ingredient.metadata.estimatedWeight}g
                        </p>
                      )}
                      {ingredient.metadata.calories && (
                        <p>
                          <strong>Calorías:</strong> {ingredient.metadata.calories}
                        </p>
                      )}
                      {ingredient.metadata.brand && (
                        <p>
                          <strong>Marca:</strong> {ingredient.metadata.brand}
                        </p>
                      )}
                      {ingredient.metadata.quantity && (
                        <p>
                          <strong>Cantidad:</strong> {ingredient.metadata.quantity}
                        </p>
                      )}
                      {ingredient.metadata.context && (
                        <p>
                          <strong>Contexto:</strong> {ingredient.metadata.context}
                        </p>
                      )}
                    </div>

                    {/* Sinónimos */}
                    {ingredient.synonyms.length > 0 && (
                      <div className="mb-3">
                        <p className="text-xs font-semibold text-gray-700 mb-1">
                          Sinónimos:
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {ingredient.synonyms.slice(0, 3).map((syn, i) => (
                            <span
                              key={i}
                              className="text-xs bg-gray-200 px-2 py-1 rounded text-gray-900"
                            >
                              {syn}
                            </span>
                          ))}
                          {ingredient.synonyms.length > 3 && (
                            <span className="text-xs text-gray-500">
                              +{ingredient.synonyms.length - 3} más
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Fecha */}
                    <p className="text-xs text-gray-400 mb-3">
                      Agregado:{' '}
                      {new Date(ingredient.createdAt).toLocaleDateString()}
                    </p>

                    {/* Botones de acción */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(ingredient)}
                        className="flex-1 bg-blue-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-blue-600 transition-colors"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(ingredient.id)}
                        className="flex-1 bg-red-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-red-600 transition-colors"
                      >
                        Eliminar
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
