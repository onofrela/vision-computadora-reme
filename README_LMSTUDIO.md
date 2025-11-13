# Sistema de Análisis de Alimentos con Qwen VL

Este proyecto utiliza el modelo de visión multimodal **Qwen VL** a través de **LM Studio** para analizar imágenes de alimentos y proporcionar descripciones detalladas.

## Requisitos Previos

1. **LM Studio** instalado y ejecutándose
2. **Modelo Qwen VL** cargado en LM Studio
3. **Node.js** (versión 18 o superior)

## Configuración

### 1. Configurar LM Studio

1. Abre LM Studio
2. Carga el modelo Qwen VL
3. Inicia el servidor local (debería estar disponible en `http://127.0.0.1:1234`)
4. Asegúrate de que el servidor esté aceptando peticiones

### 2. Configurar Variables de Entorno

El archivo `.env.local` ya está creado con la configuración predeterminada:

```env
LM_STUDIO_API_URL=http://127.0.0.1:1234
```

Si tu instancia de LM Studio está en una dirección diferente, actualiza esta variable.

### 3. Instalar Dependencias

```bash
npm install
```

### 4. Ejecutar el Proyecto

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Funcionamiento

### Arquitectura

```
Frontend (Next.js)
    ↓
API Route (/api/analyze-image)
    ↓
LM Studio API (local)
    ↓
Modelo Qwen VL
    ↓
Respuesta JSON estructurada
```

### Flujo de Análisis

1. **Usuario sube imagen**: Puede ser desde archivo o cámara
2. **Conversión a base64**: La imagen se convierte a base64 en el cliente
3. **Llamada a API Route**: El cliente llama a `/api/analyze-image`
4. **Prompt dinámico**: La API construye un prompt específico según el tipo de contenido
5. **Análisis con Qwen VL**: El modelo analiza la imagen y retorna JSON
6. **Presentación de resultados**: Los resultados se muestran en la UI con formato

### Tipos de Análisis

El sistema diferencia entre tres tipos de contenido:

#### 1. Platillos Preparados
- Descripción detallada del platillo
- Ingredientes visibles
- Presentación
- Calorías estimadas
- Peso de la porción

#### 2. Ingredientes Sueltos
- Identificación de ingredientes
- Peso aproximado de cada uno
- Estado/frescura visible

#### 3. Productos Empaquetados
- Identificación de marca
- Lectura de etiquetas (si es visible)
- Contenido estimado

## Estructura del Proyecto

```
vision-computadora/
├── app/
│   ├── api/
│   │   └── analyze-image/
│   │       └── route.ts          # API Route que conecta con LM Studio
│   ├── food-recognition/
│   │   └── page.tsx              # Página principal de análisis
│   └── page.tsx                  # Home page
├── components/
│   ├── FoodRecognitionResult.tsx # Muestra resultados del análisis
│   ├── ImageUploader.tsx         # Componente de carga de imágenes
│   └── LoadingSpinner.tsx        # Indicador de carga
├── lib/
│   ├── foodRecognition.ts        # Lógica de reconocimiento vía API
│   └── food101Classes.ts         # (Opcional) Clases de referencia
└── .env.local                    # Configuración de API
```

## API Endpoints

### POST /api/analyze-image

Analiza una imagen de comida y retorna descripción detallada.

**Request:**
```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQ..."
}
```

**Response:**
```json
{
  "type": "platillo | ingrediente | producto_empaquetado | desconocido",
  "description": "Descripción detallada del análisis",
  "ingredients": ["ingrediente1", "ingrediente2"],
  "estimatedCalories": "300-400 kcal",
  "estimatedWeight": "250-300g",
  "brand": "Marca (si aplica)",
  "confidence": 0.85
}
```

## Personalización

### Modificar el Prompt

El prompt enviado al modelo se encuentra en `/app/api/analyze-image/route.ts`:

```typescript
const systemPrompt = `Eres un experto en análisis de alimentos...`;
```

Puedes modificarlo para ajustar el tipo de análisis que deseas obtener.

### Ajustar Parámetros del Modelo

En el mismo archivo, puedes ajustar:

```typescript
{
  temperature: 0.7,  // Creatividad del modelo (0-1)
  max_tokens: 1000,  // Longitud máxima de respuesta
}
```

## Troubleshooting

### Error: "No se pudo conectar con LM Studio"

- Verifica que LM Studio esté ejecutándose
- Comprueba que el modelo Qwen VL esté cargado
- Asegúrate de que la URL en `.env.local` sea correcta
- Verifica que el puerto 1234 no esté bloqueado

### Error: "No se recibió respuesta del modelo"

- El modelo puede estar sobrecargado, espera unos segundos
- Verifica que Qwen VL esté correctamente cargado
- Revisa los logs de LM Studio para ver errores

### Respuestas no estructuradas

- El modelo puede no estar siguiendo el formato JSON
- Ajusta el prompt del sistema para ser más específico
- Considera usar un temperature más bajo (ej: 0.5)

## Diferencias con la Versión Anterior

| Aspecto | Anterior | Actual |
|---------|----------|--------|
| **Modelo** | EfficientNetB1 Food-101 | Qwen VL |
| **Procesamiento** | Cliente (TensorFlow.js) | Servidor (LM Studio) |
| **Salida** | 101 clases predefinidas | Descripción en lenguaje natural |
| **Tamaño** | ~26MB descarga inicial | Sin descarga (API local) |
| **Flexibilidad** | Solo 101 categorías | Análisis abierto de cualquier comida |
| **Información** | Clasificación + peso | Descripción + ingredientes + calorías + peso + marca |

## Ventajas del Nuevo Enfoque

1. **Más flexibilidad**: No está limitado a 101 categorías
2. **Análisis más rico**: Descripción detallada, no solo clasificación
3. **Identificación de marcas**: Puede leer etiquetas y marcas
4. **Procesamiento local**: Todo se ejecuta en tu máquina, sin necesidad de internet
5. **Sin límites de API**: No hay costos ni límites de uso
6. **Personalizable**: Puedes ajustar el prompt para diferentes casos de uso

## Próximos Pasos

- [ ] Agregar soporte para múltiples idiomas en las descripciones
- [ ] Implementar caché de análisis para imágenes repetidas
- [ ] Agregar estimación de información nutricional más detallada
- [ ] Permitir al usuario personalizar el prompt desde la UI
- [ ] Agregar comparación de alimentos (analizar múltiples imágenes)

## Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.
