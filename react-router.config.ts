import type { Config } from '@react-router/dev/config';

export default {
  ssr: true,
  future: {
    // Vite Environment API を有効化し、Cloudflare Vite プラグインと
    // React Router のビルドを統合する。これがないとビルド出力先が衝突する。
    v8_viteEnvironmentApi: true,
  },
} satisfies Config;
