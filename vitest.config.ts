import path from 'node:path';

import { cloudflareTest, readD1Migrations } from '@cloudflare/vitest-pool-workers';
import { defineConfig } from 'vitest/config';

// テストは Workers ランタイム (Miniflare) 上で実行される。
// D1 は wrangler.jsonc の定義からローカルに再現され、
// マイグレーションは test/apply-migrations.ts で適用される。
export default defineConfig(async () => {
  const migrations = await readD1Migrations(path.join(import.meta.dirname, 'drizzle/migrations'));

  return {
    resolve: {
      alias: { '~': path.join(import.meta.dirname, 'app') },
    },
    plugins: [
      cloudflareTest({
        wrangler: { configPath: './wrangler.jsonc' },
        miniflare: {
          bindings: { TEST_MIGRATIONS: migrations },
        },
      }),
    ],
    test: {
      include: ['test/**/*.test.ts'],
      setupFiles: ['./test/apply-migrations.ts'],
    },
  };
});
