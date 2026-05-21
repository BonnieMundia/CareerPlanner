import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    proxy: {
      '/proxy/remotive': {
        target: 'https://remotive.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/proxy\/remotive/, '')
      },
      '/proxy/arbeitnow': {
        target: 'https://www.arbeitnow.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/proxy\/arbeitnow/, '')
      },
      '/proxy/jobicy': {
        target: 'https://jobicy.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/proxy\/jobicy/, '')
      },
      '/proxy/himalayas': {
        target: 'https://himalayas.app',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/proxy\/himalayas/, '')
      }
    }
  }
})
