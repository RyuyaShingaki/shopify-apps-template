# Changelog

本雛形の変更履歴。形式は [Keep a Changelog](https://keepachangelog.com/ja/1.1.0/) に準拠する。

この雛形からコピーして新規プロジェクトを開始したら、本ファイルの内容をリセットしてプロジェクト自身の変更履歴として使うこと。

## [Unreleased]

### Added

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
