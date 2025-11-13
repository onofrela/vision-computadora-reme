import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const maxDuration = 60;

interface ParsedIngredient {
  name: string;
  quantity?: string;
  context?: string;
  fullText: string;
}

interface ParseRecipeResponse {
  ingredients: ParsedIngredient[];
  totalFound: number;
}

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (!text) {
      return NextResponse.json(
        { error: 'No se proporcionó texto para analizar' },
        { status: 400 }
      );
    }

    const LM_STUDIO_API_URL = process.env.LM_STUDIO_API_URL;

    if (!LM_STUDIO_API_URL) {
      return NextResponse.json(
        { error: 'LM Studio API URL no configurada' },
        { status: 500 }
      );
    }

    // Prompt para extraer ingredientes con contexto completo
    const prompt = `Analiza el siguiente texto y extrae TODOS los ingredientes mencionados.
Para cada ingrediente, identifica:
1. El nombre del ingrediente (normalizado y en singular)
2. La cantidad si está especificada
3. El contexto/preparación si está mencionado (ej: "picada", "rallada", "en cubos")

El texto puede ser una receta completa o una lista simple de ingredientes.

IMPORTANTE:
- Devuelve SOLO un JSON válido, sin texto adicional antes o después
- Extrae TODOS los ingredientes que encuentres, no omitas ninguno
- Si un ingrediente tiene múltiples menciones, inclúyelo solo una vez con la primera mención
- Normaliza los nombres (ej: "tomates" → "tomate")

Formato de respuesta JSON:
{
  "ingredients": [
    {
      "name": "nombre del ingrediente normalizado",
      "quantity": "cantidad si está especificada, o null",
      "context": "contexto/preparación si está mencionado, o null",
      "fullText": "texto original completo del ingrediente"
    }
  ]
}

Texto a analizar:
${text}

JSON de respuesta:`;

    // Llamar a LM Studio API
    const response = await fetch(`${LM_STUDIO_API_URL}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'qwen-vl',
        messages: [
          {
            role: 'system',
            content:
              'Eres un asistente experto en análisis de recetas e ingredientes. Tu tarea es extraer ingredientes de texto y devolver información estructurada en formato JSON.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.3, // Temperatura baja para mayor precisión
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      console.error('Error from LM Studio:', await response.text());
      return NextResponse.json(
        { error: 'Error al comunicarse con el modelo de IA' },
        { status: 500 }
      );
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content || '';

    console.log('Raw response from LM Studio:', content);

    // Intentar parsear el JSON de la respuesta
    let parsedResult: ParseRecipeResponse;

    try {
      // Buscar JSON en la respuesta (puede estar envuelto en texto)
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsedResult = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('No se encontró JSON en la respuesta');
      }
    } catch (parseError) {
      console.error('Error parsing JSON:', parseError);

      // Fallback: intentar extraer ingredientes de forma simple
      parsedResult = fallbackParsing(text);
    }

    // Validar y limpiar resultados
    if (!parsedResult.ingredients || !Array.isArray(parsedResult.ingredients)) {
      parsedResult = fallbackParsing(text);
    }

    // Agregar contador total
    const response_data: ParseRecipeResponse = {
      ingredients: parsedResult.ingredients,
      totalFound: parsedResult.ingredients.length,
    };

    return NextResponse.json(response_data);
  } catch (error) {
    console.error('Error in parse-recipe API:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

/**
 * Parsing de fallback cuando el LLM no devuelve JSON válido
 * Usa heurísticas simples para extraer ingredientes
 */
function fallbackParsing(text: string): ParseRecipeResponse {
  const lines = text.split('\n').filter((line) => line.trim().length > 0);

  const ingredients: ParsedIngredient[] = [];
  const commonWords = new Set([
    'ingredientes',
    'ingredients',
    'para',
    'la',
    'receta',
    'preparación',
    'preparacion',
    'modo',
    'de',
    'preparar',
  ]);

  for (const line of lines) {
    const trimmed = line.trim();

    // Ignorar líneas muy cortas o que son títulos
    if (
      trimmed.length < 3 ||
      commonWords.has(trimmed.toLowerCase()) ||
      trimmed.endsWith(':')
    ) {
      continue;
    }

    // Intentar extraer cantidad y nombre
    // Patrones comunes: "2 tazas de harina", "500g de azúcar", "1 cebolla picada"
    const quantityMatch = trimmed.match(
      /^(\d+[\.,]?\d*\s*(?:tazas?|cucharadas?|cucharaditas?|kg|g|ml|l|unidades?|piezas?|libras?)?)\s+(?:de\s+)?(.+)$/i
    );

    if (quantityMatch) {
      const quantity = quantityMatch[1].trim();
      const rest = quantityMatch[2].trim();

      // Separar nombre y contexto
      const contextMatch = rest.match(/^([^,(]+)[\s,]+(.+)$/);

      if (contextMatch) {
        ingredients.push({
          name: contextMatch[1].trim(),
          quantity,
          context: contextMatch[2].trim(),
          fullText: trimmed,
        });
      } else {
        ingredients.push({
          name: rest,
          quantity,
          fullText: trimmed,
        });
      }
    } else {
      // Sin cantidad explícita, solo nombre
      const contextMatch = trimmed.match(/^([^,(]+)[\s,]+(.+)$/);

      if (contextMatch) {
        ingredients.push({
          name: contextMatch[1].trim(),
          context: contextMatch[2].trim(),
          fullText: trimmed,
        });
      } else {
        ingredients.push({
          name: trimmed,
          fullText: trimmed,
        });
      }
    }
  }

  return {
    ingredients,
    totalFound: ingredients.length,
  };
}
