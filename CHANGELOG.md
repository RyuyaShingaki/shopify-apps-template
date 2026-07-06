# Changelog

本雛形の変更履歴。形式は [Keep a Changelog](https://keepachangelog.com/ja/1.1.0/) に準拠する。

この雛形からコピーして新規プロジェクトを開始したら、本ファイルの内容をリセットしてプロジェクト自身の変更履歴として使うこと。

## [Unreleased]

### Added

- App Bridge + Polaris Web Components (`s-*`) の実装 (2026-07-06)
  - `app.tsx` に `AppProvider` (embedded) を追加し、`app-bridge.js` / `polaris.js` を注入
  - `app._index.tsx` を `s-page` / `s-section` / `s-paragraph` に書き換え、`@shopify/polaris-types` を導入
- webhook 処理の実装 (2026-07-06)
  - `app/uninstalled` で該当ショップのセッションを削除、`app/scopes_update` でセッションの scope を更新
  - `shopify.app.toml` に `app/scopes_update` 購読を追加
- `shopify app dev` 対応 (2026-07-06)
  - `shopify.web.toml` と `scripts/sync-dev-vars.mjs` (CLI の環境変数を `.dev.vars` へ橋渡し) を追加
  - `vite.config.ts` にトンネル用の server 設定 (PORT / allowedHosts / HMR) を追加
- `shopify_session.shop` にインデックスを追加 (マイグレーション `0001`) (2026-07-06)
- `.prettierignore` を追加 (生成物・テンプレートを除外) (2026-07-06)

- 初版: React Router v7 (Framework Mode) + Cloudflare Workers + D1 + Drizzle ORM による Shopify アプリ雛形 (2026-07-04)
  - Shopify OAuth (`@shopify/shopify-app-react-router`) と D1 ベースのセッションストレージ
  - 埋め込みアプリのルート構成 (`_index` / `app` / `app._index` / `auth.$` / `webhooks`)
- Claude Code 用の `.claude/` 一式 (rules / skills / settings) と CLAUDE.md
- `shopify.app.toml` (Shopify CLI 用アプリ設定の雛形) (2026-07-04)
- Shopify Dev MCP のプロジェクトスコープ設定 `.mcp.json` (2026-07-04)
- Admin GraphQL の型生成 (`@shopify/api-codegen-preset` + `.graphqlrc.ts`。`app._index` に利用例) (2026-07-04)
- ESLint flat config (`@shopify/eslint-plugin` + `eslint-config-prettier`) と `npm run lint` (2026-07-04)
- Vitest + `@cloudflare/vitest-pool-workers` (Workers ランタイム上で実行。D1 セッションストレージのテスト同梱) (2026-07-04)
- GitHub Actions CI (`.github/workflows/ci.yml`。lint / typecheck / test / build) (2026-07-04)

### Changed

- `worker-configuration.d.ts` を `Cloudflare.Env` 名前空間にも対応する形へ変更 (vitest-pool-workers 対応) (2026-07-04)
- `shopify-cloudflare-scaffold` スキルを現構成 (ESLint / Vitest / Codegen / CI / MCP を含む) に合わせて再構築 (2026-07-04)
- Admin API バージョンを 2026-07 に更新 (`shopify.server.ts` / `shopify.app.toml` / `.graphqlrc.ts` + 型再生成) (2026-07-06)
- `wrangler.jsonc` の `compatibility_date` を 2026-06-01 に更新 (2026-07-06)
- root の ErrorBoundary を `isRouteErrorResponse` 分岐 + 汎用メッセージに変更 (内部エラーの詳細はログのみ) (2026-07-06)
- `entry.server.tsx` の `renderToReadableStream` に `signal: request.signal` を追加 (2026-07-06)
- `.claude/rules/polaris-web-components.md` を Polaris Web Components (`s-*`) 前提に全面改訂し、rules 全体の記述と括弧表記を実態に合わせて修正 (2026-07-06)
