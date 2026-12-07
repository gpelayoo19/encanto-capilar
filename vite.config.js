import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { seoPlugin } from './plugins/vite-plugin-seo.js';

export default defineConfig({ plugins: [react(), seoPlugin()] });
