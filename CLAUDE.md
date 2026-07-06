# Shopify Apps Template

## 概要

Shopify アプリ (カスタムアプリ含む) を **Cloudflare Workers** 上に構築するための雛形。このディレクトリをコピーして新規プロジェクトを開始する。Claude Code での開発を前提としており、`.claude/` にルール・スキルを同梱する。

このリポジトリ自体は雛形なので、コピー後は本ファイル・README.md・CHANGELOG.md をプロジェクトの内容に合わせて書き換えること。

## 新規プロジェクトの開始手順

1. このディレクトリを新プロジェクト名 (kebab-case) でコピーする (`node_modules` / `build` / `.wrangler` / `.react-router` は除外)。
2. プロジェクト名 `shopify-apps-template` を一括置換する。対象:
   - `package.json` の `name` と `db:migrate:local` / `db:migrate:remote` スクリプト (D1 データベース名)
   - `wrangler.jsonc` の `name` / `vars.SHOPIFY_APP_URL` / `d1_databases[0].database_name`
   - `shopify.app.toml` の `name` / `handle` / `application_url` / `redirect_urls`
3. `shopify.app.toml` の `client_id` を実アプリの値に置き換える (`shopify app config link` で紐付けてもよい)。
4. README.md の手順に従い、Shopify アプリ作成・D1 作成・環境変数設定を行う。
5. CLAUDE.md (本ファイル) と README.md をプロジェクト固有の内容に書き換え、CHANGELOG.md をリセットする。

## 配信形態の指針

- **Shopify 内で完結できる要件なら、そもそもホスティングしない (本雛形を使わない)。** 管理画面の標準機能・Shopify Flow・メタフィールドで済む場合や、Admin API トークンで外部スクリプトから API を叩くだけの連携は、Admin の「カスタムアプリ (Admin API トークン方式)」等で対応する。本雛形が必要になるのは、埋め込み UI・拡張機能・Webhook 受信・OAuth・独自バックエンドや定期処理など、常時稼働するサーバーが必要な場合のみ。
- 単一ストア向けなら Shopify CLI で作成し **Custom distribution (単一ストア配布)** とする。App Store 審査・Billing は不要。
- Admin の「カスタムアプリ (Admin API トークン方式)」は拡張機能 (Checkout UI Extension / Theme App Extension 等) を持てない。拡張や埋め込み UI が必要な場合は必ず CLI アプリとする。

## 技術スタック

| 領域           | 採用技術                                                                     |
| -------------- | ---------------------------------------------------------------------------- |
| フレームワーク | React Router v7 (Framework Mode)                                             |
| ホスティング   | Cloudflare Workers (`workers/app.ts`)                                        |
| DB / ORM       | Cloudflare D1 (SQLite) + Drizzle ORM (`drizzle-orm/d1`)                      |
| 認証           | `@shopify/shopify-app-react-router` (OAuth。セッションは D1 保存)            |
| UI             | Shopify Polaris Web Components (`s-*`) + App Bridge                          |
| API            | Shopify Admin GraphQL API (`@shopify/api-codegen-preset` で型生成)           |
| テスト         | Vitest + `@cloudflare/vitest-pool-workers` (Workers ランタイム上で実行)      |
| Lint / Format  | ESLint (flat config、`@shopify/eslint-plugin`) + Prettier                    |
| CI             | GitHub Actions (`.github/workflows/ci.yml`。lint / typecheck / test / build) |

## AI 開発支援 (Shopify AI Toolkit)

- `.mcp.json` に Shopify Dev MCP (`@shopify/dev-mcp`) を同梱している。Shopify ドキュメント検索・Admin GraphQL スキーマの検証に使う (認証不要)。
- 加えて Shopify AI Toolkit プラグインの導入を推奨する (環境ごとに 1 回): `claude plugin install shopify-ai-toolkit@claude-plugins-official`

## ルール

コーディング・ライティング規約は `.claude/rules/` を参照。特に日本語ドキュメントは `.claude/rules/writing.md` (半角括弧・外側スペースのルール) に従う。

`.claude/skills/shopify-cloudflare-scaffold/` は本雛形の生成元スキル。雛形をゼロから再生成する場合や、テンプレートファイルの出自を確認する場合に参照する。

## 開発コマンド

```bash
npm run dev               # 開発サーバー (react-router dev)
npm run build             # 本番ビルド
npm run deploy            # build + wrangler deploy
npm run typecheck         # react-router typegen + tsc
npm run lint              # ESLint (警告ゼロが CI の通過条件)
npm run test              # Vitest (Workers ランタイム上で実行)
npm run graphql-codegen   # Admin GraphQL の型生成 (app/types/)
npm run db:generate       # スキーマからマイグレーション生成 (Drizzle)
npm run db:migrate:local  # ローカル D1 にマイグレーション適用
shopify app dev           # 管理画面 iframe での確認 (トンネル + .dev.vars 自動同期。拡張も同時起動)
shopify app deploy        # 拡張・アプリ設定のデプロイ
```
