import { cloudflare } from '@cloudflare/vite-plugin';
import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';

// `shopify app dev` 経由の起動では、CLI がトンネル URL (SHOPIFY_APP_URL または HOST) と
// PORT / FRONTEND_PORT を環境変数で渡してくる。トンネルドメインからのアクセス許可と
// HMR の WebSocket 接続を通すため、ここで server 設定に反映する。
const appUrl = process.env.SHOPIFY_APP_URL ?? process.env.HOST;
const host = appUrl ? new URL(appUrl).hostname : 'localhost';

const hmrConfig =
  host === 'localhost'
    ? { protocol: 'ws', host: 'localhost', port: 64999, clientPort: 64999 }
    : {
        protocol: 'wss',
        host,
        port: Number(process.env.FRONTEND_PORT) || 8002,
        clientPort: 443,
      };

export default defineConfig({
  resolve: {
    // tsconfig.json の paths (~/* -> ./app/*) を解決する (Vite 8 ネイティブ機能)。
    tsconfigPaths: true,
  },
  server: {
    port: Number(process.env.PORT) || 5173,
    allowedHosts: [host],
    cors: { preflightContinue: true },
    hmr: hmrConfig,
  },
  plugins: [cloudflare({ viteEnvironment: { name: 'ssr' } }), reactRouter()],
});
