// Importa las configuraciones recomendadas básicas de ESLint para JavaScript
import js from '@eslint/js'

// Importa un conjunto de variables globales predefinidas (como window, document, etc.)
import globals from 'globals'

// Importa el plugin de ESLint para validar el uso correcto de los React Hooks
import reactHooks from 'eslint-plugin-react-hooks'

// Importa el plugin de ESLint que trabaja con React Refresh (usado por Vite para recarga en caliente)
import reactRefresh from 'eslint-plugin-react-refresh'

// Importa utilidades modernas para definir configuraciones y archivos ignorados en ESLint
import { defineConfig, globalIgnores } from 'eslint/config'

// Exporta la configuración principal de ESLint
export default defineConfig([
  // Indica a ESLint que ignore completamente la carpeta "dist" (donde se guardan los archivos compilados)
  globalIgnores(['dist']),

  {
    // Define los archivos que ESLint debe analizar: todos los .js y .jsx dentro del proyecto
    files: ['**/*.{js,jsx}'],

    // Extiende configuraciones base recomendadas de distintos plugins y ESLint
    extends: [
      js.configs.recommended, // Reglas básicas recomendadas de ESLint para JavaScript
      reactHooks.configs['recommended-latest'], // Reglas recomendadas para asegurar el uso correcto de los React Hooks
      reactRefresh.configs.vite, // Reglas específicas para proyectos que usan Vite y React Refresh
    ],

    // Configura opciones del lenguaje para el analizador de ESLint
    languageOptions: {
      ecmaVersion: 2020, // Define que se usará la sintaxis de ECMAScript 2020
      globals: globals.browser, // Usa las variables globales del entorno de navegador (window, document, etc.)
      parserOptions: {
        ecmaVersion: 'latest', // Permite usar la versión más reciente de ECMAScript
        ecmaFeatures: { jsx: true }, // Habilita la sintaxis JSX usada por React
        sourceType: 'module', // Indica que se usa el sistema de módulos ES6 (import/export)
      },
    },

    // Reglas personalizadas específicas para este proyecto
    rules: {
      // Marca error si hay variables declaradas pero no usadas,
      // excepto las que empiecen con una letra mayúscula o guion bajo (por ejemplo: CONFIG o API_URL)
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
    },

    // Indica a ESLint que ignore los archivos con extensión .css (no son código JavaScript)
    ignores: ['**/*.css'],
  },
])