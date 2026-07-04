import { applyD1Migrations, env } from 'cloudflare:test';

// vitest.config.ts の miniflare.bindings 経由で渡されたマイグレーションを
// テスト実行前にローカル D1 へ適用する。
await applyD1Migrations(env.DB, env.TEST_MIGRATIONS);
