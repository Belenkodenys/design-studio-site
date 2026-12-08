import nextVitals from 'eslint-config-next/core-web-vitals'
export default [
  ...nextVitals,
  { ignores: ['.next/**', 'out/**', 'public/**', 'node_modules/**', 'scripts/**'] },
  {
    rules: {
      // React Compiler strictness: valid patterns in this codebase, keep visible but non-blocking
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/immutability': 'warn',
      'react-hooks/refs': 'warn',
      'react-hooks/preserve-manual-memoization': 'warn',
      '@next/next/no-html-link-for-pages': 'warn',
      '@next/next/no-img-element': 'off',
    },
  },
]
