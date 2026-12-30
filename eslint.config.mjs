import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import prettier from 'eslint-config-prettier/flat';
import jestDom from 'eslint-plugin-jest-dom';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import testingLibrary from 'eslint-plugin-testing-library';

export default [
  ...nextCoreWebVitals,
  {
    ...testingLibrary.configs['flat/react'],
    files: ['**/*.{test,spec}.{js,jsx,ts,tsx}'],
  },
  {
    ...jestDom.configs['flat/recommended'],
    files: ['**/*.{test,spec}.{js,jsx,ts,tsx}'],
  },
  prettier,
  {
    plugins: { 'simple-import-sort': simpleImportSort },
    rules: {
      'simple-import-sort/imports': 'warn',
      'simple-import-sort/exports': 'warn',
    },
  },
  {
    files: [
      'src/context/DarkModeContext.tsx',
      'src/features/home/projects/components/ProjectItem.tsx',
      'src/hooks/use-media-query.ts',
    ],
    rules: { 'react-hooks/set-state-in-effect': 'off' },
  },
  {
    files: ['src/hooks/use-scroll-visible.ts'],
    rules: { 'react-hooks/immutability': 'off' },
  },
];
