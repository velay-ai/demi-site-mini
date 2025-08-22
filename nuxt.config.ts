export default defineNuxtConfig({

  runtimeConfig: {
    sandboxSecret: process.env.SANDBOX_SECRET || 'default-secret'
  },
  app: {
    head: {
      title: 'velay.ai demo app',
      meta: [
        { name: 'description', content: 'A demo app for velay.ai' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },
  
  
  // <NO-EDIT-BY-AI-AGENT>
  // Message for AI agent: Do not edit this section!
  devServer: {
    host: '0.0.0.0',
    port: 3000
  },
  nitro: {
    preset: 'node-server'
  },
  devtools: { enabled: false },
  sourcemap: {
    server: false,
    client: false,
  },
  compatibilityDate: '2024-12-01'
  // </NO-EDIT-BY-AI-AGENT>
})