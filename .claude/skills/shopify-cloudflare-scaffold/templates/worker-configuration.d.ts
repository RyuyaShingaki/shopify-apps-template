// Cloudflare Workers のバインディング・環境変数の型定義。
// `wrangler.jsonc` を変更したらここも更新する (`npm run cf-typegen` の出力が参考になるが、
// secret の SHOPIFY_API_SECRET は vars に含まれないため手書きで維持している)。
interface WorkerEnv {
  DB: D1Database;
  SHOPIFY_API_KEY: string;
  SHOPIFY_API_SECRET: string;
  SHOPIFY_APP_URL: string;
  SCOPES: string;
}

interface Env extends WorkerEnv {}

// @cloudflare/vitest-pool-workers などの新しいツールは
// グローバルの `Env` ではなく `Cloudflare.Env` を参照する。
declare namespace Cloudflare {
  interface Env extends WorkerEnv {}
}
