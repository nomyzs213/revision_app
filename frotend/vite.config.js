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
        target: "http://127.0.0.1:8081",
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
        test: resolve(__dirname, 'pages/test.html'),
        test_result: resolve(__dirname, 'pages/test_result.html')
      },
    },
  },
  plugins: [react()]
});