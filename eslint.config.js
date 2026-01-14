import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettierConfig from 'eslint-config-prettier';

export default tseslint.config(
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  prettierConfig, // Tắt các rules xung đột với prettier
  {
    languageOptions: {
      parserOptions: {
        ecmaVersion: 2020,
        sourceType: 'module',
      },
    },
    rules: {
      'semi': [2, 'always'],
      'quotes': ['error', 'single'],
      'camelcase': 0,
      'no-return-assign': 0,
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-namespace': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      'space-before-function-paren': [0, { anonymous: 'always', named: 'always' }],
    },
  },
  {
    // Cấu hình các file muốn bỏ qua (thay thế cho .eslintignore)
    ignores: ['build/', 'node_modules/', 'dist/'],
  }
);