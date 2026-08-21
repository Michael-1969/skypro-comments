import js from '@eslint/js';
// import config from 'eslint-config-prettier';

import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';

import globals from 'globals';
import { defineConfig } from 'eslint/config';

export default defineConfig([
    js.configs.recommended,
    {
        files: ['**/*.{js,mjs,cjs}'],
        plugins: { js },
        extends: ['js/recommended'],
        languageOptions: {
            globals: globals.browser,
            ecmaVersion: 'latest',
            sourceType: 'module',
        },
        rules: { eqeqeq: ['error', 'always'] },
    },
    eslintPluginPrettierRecommended,
    {
        rules: {
            'prettier/prettier': [
                'error',
                {
                    semi: true,
                    singleQuote: true,
                    // длина строки до переноса
                    printWidth: 100,
                    // 4 пробела для отступа
                    tabWidth: 4,
                    // запятая после последнего элемента в объектах и массивах
                    trailingComma: 'all',
                    // перенос стрелочных функций с одним аргументом
                    arrowParens: 'always',
                },
            ],
        },
    },
]);
