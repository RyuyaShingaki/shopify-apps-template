import { cloudflare } from '@cloudflare/vite-plugin';
import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    // tsconfig.json の paths (~/* -> ./app/*) を解決する (Vite 8 ネイティブ機能)。
    tsconfigPaths: true,
  },
  plugins: [cloudflare({ viteEnvironment: { name: 'ssr' } }), reactRouter()],
});
