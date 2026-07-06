---
name: shopify-cloudflare-scaffold
description: Cloudflare Workers 上に Shopify カスタムアプリの雛形を生成する。React Router v7 (framework mode)、Vite、TypeScript、Cloudflare D1、Drizzle ORM を使用。Cloudflare Workers でホストする新規 Shopify アプリプロジェクトを始めるときに使う。ただし Shopify 内で完結できる要件 (標準機能・Flow・メタフィールドで済む、または Admin API トークンで外部から叩くだけ) ならホスティング不要のため使わず、その旨を案内する。Shopify OAuth、D1 ベースのセッションストレージ、埋め込みアプリのルート構成に加え、ESLint、Vitest (Workers ランタイム)、GraphQL Codegen、CI を備えた、ビルド検証済みのスケルトンを生成する。
---

# Cloudflare Workers 上の Shopify カスタムアプリ — 雛形生成

**Cloudflare Workers** をターゲットとする新規 Shopify カスタムアプリの雛形を生成する。React Router v7 (framework mode)、Vite、TypeScript、Cloudflare D1、Drizzle ORM を使用する。生成結果は、Shopify OAuth、D1 ベースのセッションストレージ、埋め込みアプリのルート構成に加え、ESLint (flat config)、Vitest (Workers ランタイム上で実行)、Admin GraphQL の型生成、GitHub Actions CI を備えた、ビルド検証済みのスケルトンとなる。

## 使うタイミング

**Cloudflare Workers でホストする新規 Shopify アプリ** をユーザーが始めたいときに使う。これは Workers 専用であり、Node、Vercel、Cloudflare Pages 上のアプリ向けではない。Cloudflare Pages Functions は Cron Triggers をサポートせず、React Router v7 との統合も不十分なため、Workers が正しいターゲットとなる。

## 使わないタイミング

**Shopify 内で完結できる要件なら、ホスティング自体が不要であり、このスキルを使わない。** 雛形を生成する前に要件を確認し、以下で足りる場合はその旨をユーザーに伝えて代替案を提示する。

- 管理画面の標準機能・Shopify Flow・メタフィールドで実現できる
- Admin API を外部スクリプトや既存システムから叩くだけでよい — Admin の「カスタムアプリ (Admin API トークン方式)」で対応できる

このスキルが必要になるのは、埋め込みアプリの UI、拡張機能 (Checkout UI Extension / Theme App Extension 等)、Webhook の受信、OAuth を伴う配布、独自バックエンド・DB・定期処理など、常時稼働するサーバーが必要な場合のみである。

## 生成されるもの

- Cloudflare Workers 上の React Router v7 (`workers/app.ts` がエントリ)
- Cloudflare D1 + Drizzle ORM (スキーマ、設定、生成済みマイグレーション)
- `@shopify/shopify-app-react-router` による Shopify OAuth (インスタンスはリクエストごとに生成)
- D1 ベースのセッションストレージ (`SessionStorage` の Drizzle によるカスタム実装)
- ルート: `_index`、`app` (認証付きレイアウト。`AppProvider` が App Bridge / Polaris Web Components を注入)、`app._index` (Admin GraphQL と `s-*` コンポーネントの利用例)、`auth.$`、`webhooks` (`app/uninstalled` でのセッション削除と `app/scopes_update` の反映を実装済み)
- `shopify.app.toml` (Shopify CLI 用アプリ設定) と `shopify.web.toml` (`shopify app dev` 用。`scripts/sync-dev-vars.mjs` が CLI の環境変数を `.dev.vars` に橋渡しする)
- ESLint flat config (`@shopify/eslint-plugin` + `eslint-config-prettier`)
- Vitest + `@cloudflare/vitest-pool-workers` (D1 マイグレーション適用込み。セッションストレージのテスト同梱)
- GraphQL Codegen (`@shopify/api-codegen-preset`。`admin.graphql()` のレスポンス型を生成)
- Shopify Dev MCP のプロジェクトスコープ設定 (`.mcp.json`)
- GitHub Actions CI (`lint` / `typecheck` / `test` / `build`)
- `npm run lint`、`npm run typecheck`、`npm run test`、`npm run build`、`npm run db:generate` で検証済み

## 手順

### 1. プロジェクト名を決める

プロジェクトのスラッグを kebab-case で取得する (ディレクトリ名から取るか、ユーザーに尋ねる)。これは npm パッケージ名、Worker 名、D1 データベース名、Shopify アプリの handle になる。以下では `<PROJECT_NAME>` と表記する。

### 2. テンプレートファイルをコピーする

このスキルの `templates/` ディレクトリ内の全ファイルを、ディレクトリ構造を保ったままプロジェクトルートにコピーする。各ファイル内のリテラルトークン `__PROJECT_NAME__` を `<PROJECT_NAME>` に置き換える。ドットファイルは配布の都合でドットなしの名前になっているため、コピー時にリネームする。

| テンプレート | 配置先 |
|---|---|
| `templates/package.json` | `package.json` |
| `templates/tsconfig.json` | `tsconfig.json` |
| `templates/vite.config.ts` | `vite.config.ts` |
| `templates/react-router.config.ts` | `react-router.config.ts` |
| `templates/wrangler.jsonc` | `wrangler.jsonc` |
| `templates/shopify.app.toml` | `shopify.app.toml` |
| `templates/shopify.web.toml` | `shopify.web.toml` |
| `templates/scripts/sync-dev-vars.mjs` | `scripts/sync-dev-vars.mjs` |
| `templates/drizzle.config.ts` | `drizzle.config.ts` |
| `templates/prettier.config.ts` | `prettier.config.ts` |
| `templates/eslint.config.ts` | `eslint.config.ts` |
| `templates/vitest.config.ts` | `vitest.config.ts` |
| `templates/worker-configuration.d.ts` | `worker-configuration.d.ts` |
| `templates/declarations.d.ts` | `declarations.d.ts` |
| `templates/graphqlrc.ts` | `.graphqlrc.ts` |
| `templates/gitignore` | `.gitignore` |
| `templates/dev.vars.example` | `.dev.vars.example` |
| `templates/mcp.json` | `.mcp.json` |
| `templates/node-version` | `.node-version` |
| `templates/github/workflows/ci.yml` | `.github/workflows/ci.yml` |
| `templates/workers/app.ts` | `workers/app.ts` |
| `templates/app/root.tsx` | `app/root.tsx` |
| `templates/app/entry.server.tsx` | `app/entry.server.tsx` |
| `templates/app/routes.ts` | `app/routes.ts` |
| `templates/app/db/schema.ts` | `app/db/schema.ts` |
| `templates/app/db/client.server.ts` | `app/db/client.server.ts` |
| `templates/app/shopify.server.ts` | `app/shopify.server.ts` |
| `templates/app/d1-session-storage.server.ts` | `app/d1-session-storage.server.ts` |
| `templates/app/routes/_index.tsx` | `app/routes/_index.tsx` |
| `templates/app/routes/app.tsx` | `app/routes/app.tsx` |
| `templates/app/routes/app._index.tsx` | `app/routes/app._index.tsx` |
| `templates/app/routes/auth.$.tsx` | `app/routes/auth.$.tsx` |
| `templates/app/routes/webhooks.tsx` | `app/routes/webhooks.tsx` |
| `templates/test/apply-migrations.ts` | `test/apply-migrations.ts` |
| `templates/test/env.d.ts` | `test/env.d.ts` |
| `templates/test/d1-session-storage.test.ts` | `test/d1-session-storage.test.ts` |

### 3. 依存パッケージのバージョンを更新する

`templates/package.json` のバージョンは動作確認済みのスナップショットだが、**いずれ古くなる**。インストール前に、最新バージョンと peer 制約を確認する。

```
npm view @shopify/shopify-api version
npm view @shopify/shopify-app-react-router version peerDependencies
npm view @shopify/shopify-app-session-storage version peerDependencies
npm view @cloudflare/vitest-pool-workers version peerDependencies
npm view react-router @react-router/dev @cloudflare/vite-plugin vite wrangler drizzle-orm drizzle-kit version
```

peer dependency の制約を適用し (Gotchas を参照)、`package.json` を更新する。`@shopify/shopify-app-session-storage` が要求する `@shopify/shopify-api` のメジャーバージョンを選ぶ。`react-router`、`@react-router/dev`、`@react-router/fs-routes` は同一バージョンに揃える。`vitest` は `@cloudflare/vitest-pool-workers` の peerDependencies が要求するメジャーバージョンに揃える。

### 4. インストールと検証

```
git init   # 未初期化の場合
npm install
npm run lint
npm run typecheck
npm run build
npm run db:generate
npm run test
```

すべて成功する必要がある (`npm run test` は `db:generate` でマイグレーションを生成した後に実行する)。`npm install` が `ERESOLVE` で失敗する場合、ほぼ確実に shopify-api / session-storage の peer 不一致が原因である。バージョンを修正すること。`--force` や `--legacy-peer-deps` は使わない。

ネットワークが使えるなら `npm run graphql-codegen` も実行し、`app/types/` に型が生成されることを確認する (`*.schema.json` は gitignore 済み)。

### 5. 外部セットアップをユーザーに引き継ぐ

以下はアカウントと認証情報が必要であり、Claude では実施できない。

1. Partner Dashboard で Shopify カスタムアプリを作成し、API キーとシークレットを取得する。
2. `shopify.app.toml` の `client_id` に API キーを設定する (`shopify app config link` で紐付けてもよい)。
3. `wrangler d1 create <PROJECT_NAME>` を実行し、返された `database_id` を `wrangler.jsonc` に記入する。
4. `.dev.vars.example` を `.dev.vars` にコピーし、認証情報を記入する。さらに `wrangler.jsonc` の `vars` に `SHOPIFY_API_KEY` を設定し、`wrangler secret put SHOPIFY_API_SECRET` でシークレットを設定する。
5. `SCOPES` をアプリが実際に必要とするスコープに調整する (`wrangler.jsonc` / `.dev.vars` / `shopify.app.toml` の `access_scopes` を一致させる)。
6. `npm run db:migrate:local` を実行し、続けて `npm run dev` を実行する。
7. 管理画面の iframe で埋め込み UI を確認するには `shopify app dev` を使う (CLI がトンネルを張り、`scripts/sync-dev-vars.mjs` がトンネル URL 等を `.dev.vars` に反映する)。

ランタイムの挙動 (OAuth、セッションストレージ、webhooks) は認証情報と実際の D1 データベースなしには検証できない。動作すると主張せず、その旨を明示すること。

## Gotchas

以下はいずれも実際のデバッグ時間を要したものである。このスキルが存在する主な理由でもある。

1. **shopify-api / session-storage の peer ロック。** `@shopify/shopify-app-session-storage` は `@shopify/shopify-api` の*特定のメジャーバージョン*に peer 依存する。常に `npm view @shopify/shopify-app-session-storage peerDependencies` を実行し、`@shopify/shopify-api` をそれに合わせる。不一致はインストール時の `ERESOLVE` を引き起こす。

2. **カスタムの `entry.server.tsx` が必須。** Workers ランタイムでは、`app/entry.server.tsx` が存在しないと React Router が "Could not determine server runtime" で失敗する。テンプレートは `renderToReadableStream` を使ったもの (web streams、Node API 不使用) を提供する。

3. **`future.v8_viteEnvironmentApi: true` が必須。** これがないと `@cloudflare/vite-plugin` と React Router がサーバービルドの出力ディレクトリ (`dist/ssr` と `dist/server`) で食い違い、ビルドが失敗する。`react-router.config.ts` で設定している。

4. **`resolve.tsconfigPaths: true` は Vite 8 以降が必要。** これは Vite 8 のネイティブ機能である。Vite 7 では暗黙的に無視され、`~/*` エイリアスが解決されない。その場合は `vite-tsconfig-paths` プラグインか明示的な `resolve.alias` を使う。テンプレートは Vite 8 をターゲットとしている。なお Vitest は独自の Vite を使うため、`vitest.config.ts` では明示的な `resolve.alias` で `~` を解決している。

5. **`LATEST_API_VERSION` エクスポートは存在しない。** `@shopify/shopify-api` は `LATEST_API_VERSION` をエクスポートしない。`ApiVersion` enum のメンバーを使う。`node -e "console.log(require('@shopify/shopify-api').ApiVersion)"` でメンバー一覧を表示し、最新の安定版を選んで `app/shopify.server.ts` に設定する。`.graphqlrc.ts` と `shopify.app.toml` の `api_version` も同じバージョンに揃える。

6. **リクエストごとの Shopify インスタンス。** Workers のシークレットは `process.env` ではなく `env` バインディングから来る。`app/shopify.server.ts` は `createShopify(env)` ファクトリをエクスポートし、loader と action はリクエストごとにそれを呼び出す。モジュールレベルのシングルトンを作らないこと。

7. **cf-worker アダプタ。** `app/shopify.server.ts` は先頭で `import "@shopify/shopify-api/adapters/cf-worker"` を行い、ランタイム (Web Crypto など) を設定する必要がある。Workers ランタイム上で走るテストでも同様に import する。

8. **`wrangler.jsonc` の `compatibility_flags: ["nodejs_compat"]` を維持する。** Shopify のライブラリは Node 組み込みモジュールを取り込み、Cloudflare の unenv プリセットがそれをポリフィルする。

9. **`worker-configuration.d.ts` は手書きで維持する。** `wrangler types` は secret (`SHOPIFY_API_SECRET`) を型に含められず、vars を文字列リテラル型で生成してしまう。また `@cloudflare/vitest-pool-workers` の `env` はグローバルの `Env` ではなく `Cloudflare.Env` を参照するため、テンプレートは共通の `WorkerEnv` interface を `Env` と `Cloudflare.Env` の両方に extends させている。バインディング追加時はこのファイルを手で更新する。

10. **`@shopify/eslint-plugin` の `configs.prettier` は使わない。** これは `eslint-plugin-prettier` を含み、ESLint 内で Prettier を実行する。Prettier が TS 設定ファイル (`prettier.config.ts`) を import しようとして、型ストリッピングが無効な Node (22.18 未満) では `ERR_UNKNOWN_FILE_EXTENSION` で落ちる。代わりに `eslint-config-prettier` を config 配列の最後に直接置く (フォーマットは Prettier に完全委譲する方針とも一致する)。

11. **import-x の resolver。** `@shopify/eslint-plugin` の config は resolver `"node"` を参照するため、`eslint-import-resolver-node` を devDependencies に含める必要がある。欠けると全ファイルで "unable to load resolver" エラーになる。

12. **ESLint の TS config には `jiti` が必要。** `eslint.config.ts` (TypeScript) を使うため、devDependencies に `jiti` を含める。

13. **vitest-pool-workers 0.18+ は Vitest 4 専用で、API が Vite プラグイン形式。** 旧来の `defineWorkersConfig` (`/config` サブパス) は存在しない。`import { cloudflareTest, readD1Migrations } from '@cloudflare/vitest-pool-workers'` を使い、`plugins: [cloudflareTest({ wrangler: { configPath } , miniflare: { bindings } })]` で設定する。D1 マイグレーションは `readD1Migrations` で読み、`bindings.TEST_MIGRATIONS` 経由で setup ファイル (`applyD1Migrations`) に渡す。tsconfig の `types` に `@cloudflare/vitest-pool-workers/types` を追加する。

14. **graphql-codegen は operation が必要。** `#graphql` タグ付きの GraphQL operation がソース内に 1 つもないと生成に失敗する。テンプレートの `app/routes/app._index.tsx` に `shopInfo` クエリの利用例を含めている。スキーマ取得に network アクセスが必要な点にも注意 (`shopify.dev` のプロキシを使用)。生成物のうち `app/types/*.schema.json` は巨大なため gitignore し、`.d.ts` はコミットする。

## Notes

- デプロイフローは `npm run build && wrangler deploy` である。ビルドが完全な `build/server/wrangler.json` を生成し、`wrangler deploy` がそのビルド出力を使う。
- `.mcp.json` は Shopify Dev MCP (`@shopify/dev-mcp`、認証不要) のプロジェクトスコープ設定である。加えて Shopify AI Toolkit プラグイン (`claude plugin install shopify-ai-toolkit@claude-plugins-official`) の導入を環境ごとに推奨する。
- テンプレートファイルには日本語コメントが含まれる。プロジェクトが別の言語を使う場合は翻訳または適応すること。
