export interface RecognitionResult {
  foodName: string;
  foodNameEs: string;
  confidence: number;
  estimatedWeight: {
    weight: number;
    min: number;
    max: number;
    unit: string;
  };
  category: string;
  description?: string;
  ingredients?: string[];
  brand?: string;
  synonyms?: string[];
  // Campos adicionales para facilitar la integración con la base de datos
  name?: string; // Alias para facilitar uso en AddIngredientMode
  estimatedCalories?: string;
}

interface APIAnalysisResult {
  type: 'platillo' | 'ingrediente' | 'producto_empaquetado' | 'desconocido';
  name: string;
  description: string;
  ingredients?: string[];
  estimatedCalories?: string;
  estimatedWeight?: number;
  brand?: string;
  category?: string;
  synonyms?: string[];
  confidence: number;
}

/**
 * Carga el modelo - En este caso no se necesita cargar nada ya que usamos API
 * Mantenemos la función por compatibilidad con el código existente
 */
export async function loadModel(): Promise<void> {
  // No se necesita cargar modelo, usamos LM Studio API
  console.log("✅ Sistema de análisis vía API listo");
}

/**
 * Verifica si el modelo está cargado - Siempre retorna true ya que usamos API
 */
export function isModelLoaded(): boolean {
  return true;
}

/**
 * Convierte imagen a base64 para enviar a la API
 */
export async function imageToBase64(imageElement: HTMLImageElement): Promise<string> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = imageElement.naturalWidth;
    canvas.height = imageElement.naturalHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('No se pudo obtener contexto del canvas');
    }

    ctx.drawImage(imageElement, 0, 0);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    resolve(dataUrl);
  });
}

/**
 * Parsea el peso estimado desde un número o texto del modelo
 */
function parseWeight(weightValue?: number | string | null): {
  weight: number;
  min: number;
  max: number;
} {
  // Si ya es un número, usarlo directamente
  if (typeof weightValue === 'number') {
    return {
      weight: weightValue,
      min: Math.round(weightValue * 0.8),
      max: Math.round(weightValue * 1.2),
    };
  }

  // Si es string, intentar parsearlo
  const weightStr = weightValue ? String(weightValue) : '';

  if (!weightStr || weightStr.trim() === '') {
    return { weight: 200, min: 150, max: 250 };
  }

  // Intentar extraer números del texto (ej: "200-300g", "250 gramos", etc.)
  const numbers = weightStr.match(/\d+/g);
  if (!numbers || numbers.length === 0) {
    return { weight: 200, min: 150, max: 250 };
  }

  if (numbers.length === 1) {
    const weight = parseInt(numbers[0]);
    return {
      weight,
      min: Math.round(weight * 0.8),
      max: Math.round(weight * 1.2),
    };
  }

  // Si hay dos números, asumimos que es un rango
  const min = parseInt(numbers[0]);
  const max = parseInt(numbers[1]);
  const weight = Math.round((min + max) / 2);

  return { weight, min, max };
}

/**
 * Determina el tipo de comida basado en el análisis
 */
function determineFoodCategory(type: string): string {
  const categoryMap: Record<string, string> = {
    'platillo': 'Platillo preparado',
    'ingrediente': 'Ingrediente',
    'producto_empaquetado': 'Producto empaquetado',
    'desconocido': 'Alimento',
  };

  return categoryMap[type] || 'Alimento';
}

/**
 * Analiza una imagen usando la API de LM Studio con Qwen VL
 */
export async function recognizeFood(
  imageElement: HTMLImageElement
): Promise<RecognitionResult[]> {
  try {
    // Convertir imagen a base64
    const base64Image = await imageToBase64(imageElement);

    // Llamar a la API route de Next.js
    const response = await fetch('/api/analyze-image', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        image: base64Image,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.error || `Error en la API: ${response.statusText}`
      );
    }

    const apiResult: APIAnalysisResult = await response.json();

    // Parsear peso estimado
    const weightEstimate = parseWeight(apiResult.estimatedWeight);

    // Usar el nombre proporcionado por la API o un fallback
    let foodName = apiResult.name || 'Análisis de comida';
    let foodNameEs = apiResult.name || 'Análisis de comida';

    // Si no hay nombre específico, usar tipo como fallback
    if (!apiResult.name || apiResult.name === 'Ingrediente') {
      if (apiResult.type === 'platillo') {
        foodName = 'Prepared Dish';
        foodNameEs = 'Platillo preparado';
      } else if (apiResult.type === 'ingrediente') {
        foodName = 'Ingredient';
        foodNameEs = 'Ingrediente';
      } else if (apiResult.type === 'producto_empaquetado') {
        foodName = 'Packaged Product';
        foodNameEs = 'Producto empaquetado';
      }
    }

    // Si hay marca, agregarla al nombre
    if (apiResult.brand) {
      foodName = apiResult.brand;
      foodNameEs = apiResult.brand;
    }

    // Construir resultado
    const result: RecognitionResult = {
      foodName,
      foodNameEs,
      confidence: Math.round(apiResult.confidence * 100),
      estimatedWeight: {
        weight: weightEstimate.weight,
        min: weightEstimate.min,
        max: weightEstimate.max,
        unit: 'g',
      },
      category: apiResult.category || determineFoodCategory(apiResult.type),
      description: apiResult.description,
      ingredients: apiResult.ingredients,
      brand: apiResult.brand,
      synonyms: apiResult.synonyms || [],
      // Campos adicionales
      name: foodNameEs, // Usar nombre en español como default
      estimatedCalories: apiResult.estimatedCalories,
    };

    // Retornar como array para mantener compatibilidad con la interfaz anterior
    return [result];

  } catch (error) {
    console.error('Error al analizar alimento:', error);
    throw error;
  }
}

/**
 * Convierte un File a HTMLImageElement para procesamiento
 */
export function fileToImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = e.target?.result as string;
    };

    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Convierte una URL de imagen a HTMLImageElement
 */
export function urlToImageElement(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}
