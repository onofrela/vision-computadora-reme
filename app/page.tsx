import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 font-sans">
      <main className="flex min-h-screen w-full max-w-4xl flex-col items-center justify-center py-32 px-8">
        <div className="text-center mb-12">
          <div className="text-6xl mb-6">🍎📷</div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Visión por Computadora
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Reconocimiento inteligente de alimentos usando TensorFlow.js
          </p>
        </div>

        <div className="w-full max-w-md">
          <Link
            href="/food-recognition"
            className="flex items-center justify-center gap-3 w-full h-16 px-8 bg-blue-500 hover:bg-blue-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            <span className="text-2xl">📸</span>
            <span>Reconocer Alimentos</span>
          </Link>

          <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Características:
            </h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Detección automática de alimentos</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Estimación de peso aproximado</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Nivel de confianza en la detección</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Sube imagen o usa tu cámara</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>100% privado - procesado en tu navegador</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Powered by TensorFlow.js & COCO-SSD
          </p>
        </div>
      </main>
    </div>
  );
}
