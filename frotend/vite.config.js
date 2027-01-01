import react from '@vitejs/plugin-react'
import { resolve } from 'path';
import { defineConfig } from 'vite'

// https://vite.dev/config/

export default defineConfig({
  appType: 'mpa',
  devtools: {
    apply: 'serve',
  },
  server: {
    proxy: {
      '/api': {
        target: "http://127.0.0.1:8080",
        changeOrigin: true,
        secure: false
      }
    }
  },
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'pages/home.html'),
        login: resolve(__dirname, 'pages/login.html'),
        register: resolve(__dirname, 'pages/register.html'),
        dashboard: resolve(__dirname, 'pages/dashboard.html'),
        account: resolve(__dirname, 'pages/account.html'),
        choose_module: resolve(__dirname, 'pages/choose_module.html'),
        test_form: resolve(__dirname, 'pages/test_form.html'),
        permbanned: resolve(__dirname, 'pages/permbanned.html'),
        error_400: resolve(__dirname, 'pages/errors/400.html'),
        error_401: resolve(__dirname, 'pages/errors/401.html'),
        error_404: resolve(__dirname, 'pages/errors/404.html'),
        error_500: resolve(__dirname, 'pages/errors/500.html')
      },
    },
  },
  plugins: [react()]
});