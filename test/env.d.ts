// テスト専用バインディングの型宣言。
// `cloudflare:test` の `env` は `Cloudflare.Env` として型付けされるため、
// vitest.config.ts の miniflare.bindings で注入する値をここで合成する。
declare namespace Cloudflare {
  interface Env {
    TEST_MIGRATIONS: import('@cloudflare/vitest-pool-workers').D1Migration[];
  }
}
