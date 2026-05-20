import { defineConfig } from 'vite'

export default defineConfig({
  lint: {
    rules: {
      'no-unused-vars': 'warn'
    }
  },
  fmt: {
    semi: false,
    singleQuote: true
  }
})
