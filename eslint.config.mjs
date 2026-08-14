import js from '@eslint/js';
import globals from 'globals';
// import { defineConfig } from "eslint/config";
import config from 'eslint-config-prettier';
//import plugin from 'eslint-plugin-prettier/recommended';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';

// export default defineConfig([
//   {
//     files: ["**/*.{js,mjs,cjs}"],
//     plugins: { js },
//     extends: ["js/recommended"],
//     languageOptions: { globals: globals.browser },
//     config,
//     plugin,
//   },
// ]);

export default [
    js.configs.recommended,
    {
        files: ['**/*.{js,mjs,cjs}'],
        languageOptions: {
            globals: globals.browser,
            ecmaVersion: 'latest',
            sourceType: 'module',
        },
        rules: {
            eqeqeq: ['error', 'always'],
            'no-unused-vars': 'warn',
            'no-useless-escape': [
                'error',
                {
                    allowRegexCharacters: ['-'], // Массив разрешённых символов
                },
            ],
        },
    },
    {
        ignores: ['node_modules/', 'dist/', '*.config.js', '.vscode/', '.git/'],
    },
    eslintPluginPrettierRecommended,
    config,
    {
        rules: {
            'prettier/prettier': [
                'error',
                {
                    singleQuote: true,
                    semi: true,
                    tabWidth: 4,
                },
            ],
        },
    },
];
