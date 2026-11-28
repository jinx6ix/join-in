import nextConfig from 'eslint-config-next'

const eslintConfig = [
  ...nextConfig,
  {
    rules: {
      // React 19 experimental compiler rules flag legitimate stable-ref passing
      // and state-sync patterns used by the existing template. Keep these off
      // so lint reflects real issues, not compiler false-positives.
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/no-render-ref-access': 'off',
      'react-hooks/refs': 'off',
    },
  },
  {
    ignores: ['.next/', 'src/payload-types.ts', 'src/payload-generated-schema.ts'],
  },
]

export default eslintConfig
