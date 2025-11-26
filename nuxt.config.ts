export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxtjs/tailwindcss',
    'shadcn-nuxt',
  ],
  components: [
    { path: '~/components', pathPrefix: false }
  ],
  srcDir: 'app',
  serverDir: 'server',
  runtimeConfig: {
    akeneo: {
      baseURL: process.env.AKENEO_API_URL || 'http://localhost:8080',
      clientId: process.env.AKENEO_API_CLIENT_ID || 'app_client',
      clientSecret: process.env.AKENEO_API_SECRET || 'app_secret',
      username: process.env.AKENEO_API_USERNAME || 'admin',
      password: process.env.AKENEO_API_PASSWORD || 'admin',
    },
  },
  shadcn: {
    prefix: '',
    componentDir: './components/ui'
  },
  vite: {
    server: {
      allowedHosts: ['.ngrok-free.app']
    }
  }
})
