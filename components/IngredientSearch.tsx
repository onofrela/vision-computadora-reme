'use client';

import React, { useState, useEffect, useRef } from 'react';
import { fuzzySearchIngredients } from '@/lib/db/normalizer';
import type { Ingredient } from '@/lib/db/indexedDB';

interface IngredientSearchProps {
  onSelect: (ingredient: Ingredient) => void;
}

export default function IngredientSearch({ onSelect }: IngredientSearchProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState<Array<{ ingredient: Ingredient; similarity: number }>>([]);
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const searchIngredients = async () => {
      if (searchTerm.trim().length < 2) {
        setResults([]);
        setShowResults(false);
        return;
      }

      setLoading(true);

      try {
        const searchResults = await fuzzySearchIngredients(searchTerm, 0.4);
        setResults(searchResults.slice(0, 10)); // Limitar a 10 resultados
        setShowResults(true);
      } catch (error) {
        console.error('Error searching ingredients:', error);
        setResults([]);
      }

      setLoading(false);
    };

    const debounceTimer = setTimeout(searchIngredients, 300);

    return () => clearTimeout(debounceTimer);
  }, [searchTerm]);

  const handleSelect = (ingredient: Ingredient) => {
    setSearchTerm('');
    setShowResults(false);
    onSelect(ingredient);
  };

  return (
    <div ref={searchRef} className="relative">
      <div className="relative">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => {
            if (results.length > 0) {
              setShowResults(true);
            }
          }}
          placeholder="Buscar ingredientes... (ej: tomate, papa, azúcar)"
          className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl">
          🔍
        </span>
        {loading && (
          <span className="absolute right-4 top-1/2 transform -translate-y-1/2">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
          </span>
        )}
      </div>

      {/* Resultados de búsqueda */}
      {showResults && results.length > 0 && (
        <div className="absolute z-10 w-full mt-2 bg-white rounded-lg shadow-xl border border-gray-200 max-h-96 overflow-y-auto">
          {results.map(({ ingredient, similarity }) => (
            <button
              key={ingredient.id}
              onClick={() => handleSelect(ingredient)}
              className="w-full px-4 py-3 hover:bg-blue-50 transition-colors text-left border-b border-gray-100 last:border-b-0"
            >
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-gray-800">
                      {ingredient.displayName}
                    </h4>
                    {similarity < 1 && (
                      <span className="text-xs text-gray-500">
                        ({Math.round(similarity * 100)}% similar)
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-gray-600">{ingredient.category}</p>

                  {/* Sinónimos destacados */}
                  {ingredient.synonyms.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {ingredient.synonyms.slice(0, 3).map((syn, i) => (
                        <span
                          key={i}
                          className="text-xs bg-gray-200 px-2 py-0.5 rounded text-gray-900"
                        >
                          {syn}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* No hay resultados */}
      {showResults && searchTerm.length >= 2 && results.length === 0 && !loading && (
        <div className="absolute z-10 w-full mt-2 bg-white rounded-lg shadow-xl border border-gray-200 p-4">
          <p className="text-gray-500 text-sm text-center">
            No se encontraron ingredientes que coincidan con "{searchTerm}"
          </p>
        </div>
      )}
    </div>
  );
}
