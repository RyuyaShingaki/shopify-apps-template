# Shopify Apps Template

Shopify アプリ (カスタムアプリ含む) を Cloudflare Workers 上に構築するための雛形です。React Router v7 (Framework Mode)、Cloudflare D1、Drizzle ORM を使用し、Shopify OAuth と D1 ベースのセッションストレージ、埋め込みアプリのルート構成を備えています。

Claude Code での開発を前提としており、`.claude/` にコーディング規約 (rules) と雛形生成スキルを同梱しています。プロジェクト方針は [CLAUDE.md](CLAUDE.md) を参照してください。

## この雛形が必要かの判断

**Shopify 内で完結できる要件なら、ホスティングは不要です (この雛形を使わないでください)。** 管理画面の標準機能・Shopify Flow・メタフィールドで済む場合や、Admin API トークンで外部スクリプトから API を叩くだけの連携は、Admin の「カスタムアプリ (Admin API トークン方式)」で対応できます。

この雛形が必要になるのは、次のように常時稼働するサーバーが必要な場合のみです。

- 埋め込みアプリの UI (管理画面内の独自画面)
- 拡張機能 (Checkout UI Extension / Theme App Extension 等)
- Webhook の受信
- OAuth を伴う配布、独自バックエンド・DB、定期処理

## 技術スタック

| 領域 | 採用技術 |
|---|---|
| フレームワーク | React Router v7 (Framework Mode) |
| ホスティング | Cloudflare Workers (`workers/app.ts`) |
| DB / ORM | Cloudflare D1 (SQLite) + Drizzle ORM |
| 認証 | `@shopify/shopify-app-react-router` (OAuth。セッションは D1 保存) |
| UI | Shopify Polaris Web Components (`s-*`) + App Bridge |
| API | Shopify Admin GraphQL API (`@shopify/api-codegen-preset` で型生成) |
| テスト | Vitest + `@cloudflare/vitest-pool-workers` (Workers ランタイム上で実行) |
| Lint / Format | ESLint (flat config、`@shopify/eslint-plugin`) + Prettier |
| CI | GitHub Actions (lint / typecheck / test / build) |

## 必要環境

- Node.js **22.15 以上** (Vite 8 対応の `@cloudflare/vite-plugin` が `module.registerHooks` を使うため)。本リポジトリは `.node-version` でバージョンを固定している。
- npm
- Cloudflare アカウント (Workers / D1)
- Shopify Partner アカウント

## この雛形から新規プロジェクトを作る

### 1. コピーとリネーム

1. このディレクトリを新プロジェクト名 (kebab-case) でコピーする (`node_modules` / `build` / `.wrangler` / `.react-router` は除外)。
2. `shopify-apps-template` を新プロジェクト名に一括置換する (`package.json` / `wrangler.jsonc` / `shopify.app.toml`)。
3. CLAUDE.md / README.md をプロジェクト固有の内容に書き換え、CHANGELOG.md をリセットする。

### 2. 依存インストール

```bash
npm install
```

### 3. Shopify アプリ作成 (外部作業)

1. Shopify Partner Dashboard でアプリを作成し、**API キー**と**API シークレット**を取得する。
2. 単一ストア向けの場合、配布形態は **Custom distribution (単一ストア配布)** とする。
3. `shopify.app.toml` の `client_id` に API キーを設定する。`shopify app config link` で既存アプリと紐付けてもよい。

### 4. Cloudflare D1 作成 (外部作業)

```bash
wrangler d1 create <プロジェクト名>
```

返ってきた `database_id` を `wrangler.jsonc` の `d1_databases[0].database_id` に設定する。

### 5. 環境変数

```bash
cp .dev.vars.example .dev.vars   # 値を埋める
```

- `wrangler.jsonc` の `vars.SHOPIFY_API_KEY` に API キーを設定。
- API シークレットは `wrangler secret put SHOPIFY_API_SECRET` で登録 (本番)。
- `SCOPES` はアプリに必要な Admin API スコープに合わせて変更する。

### 6. DB マイグレーション & 起動

```bash
npm run db:migrate:local
npm run dev
```

## 開発コマンド

```bash
npm run dev               # 開発サーバー (react-router dev)
npm run build             # 本番ビルド
npm run deploy            # build + wrangler deploy
npm run typecheck         # react-router typegen + tsc
npm run lint              # ESLint (警告ゼロが CI の通過条件)
npm run test              # Vitest (Workers ランタイム上で実行)
npm run test:watch        # Vitest watch モード
npm run graphql-codegen   # Admin GraphQL の型生成 (app/types/)
npm run db:generate       # スキーマからマイグレーション生成 (Drizzle)
npm run db:migrate:local  # ローカル D1 にマイグレーション適用
npm run db:migrate:remote # 本番 D1 にマイグレーション適用
```

## テスト

テストは `@cloudflare/vitest-pool-workers` により Workers ランタイム (Miniflare) 上で実行します。D1 は `wrangler.jsonc` の定義からローカルに再現され、`drizzle/migrations/` のマイグレーションがテスト開始前に適用されます (`test/apply-migrations.ts`)。

## AI 開発支援 (Shopify AI Toolkit)

- `.mcp.json` に Shopify Dev MCP (`@shopify/dev-mcp`) を同梱しています。Claude Code などの MCP 対応ツールからドキュメント検索・GraphQL スキーマ検証ができます (認証不要)。
- Shopify AI Toolkit プラグインの導入も推奨します (環境ごとに 1 回):

```bash
claude plugin install shopify-ai-toolkit@claude-plugins-official
```

## ディレクトリ構成

```
app/
├── db/
│   ├── client.server.ts         # Drizzle (D1) クライアント
│   └── schema.ts                # shopify_session ほか
├── routes/
│   ├── _index.tsx               # ランディング (shop 付きなら /app へ)
│   ├── app.tsx                  # 認証付き埋め込みレイアウト
│   ├── app._index.tsx           # アプリホーム (Admin GraphQL の利用例)
│   ├── auth.$.tsx               # OAuth
│   └── webhooks.tsx             # Webhook 受信
├── types/                       # GraphQL Codegen の生成物
├── d1-session-storage.server.ts # D1 ベースの SessionStorage 実装
├── entry.server.tsx
├── root.tsx
├── routes.ts
└── shopify.server.ts            # createShopify(env) ファクトリ
workers/app.ts                   # Workers エントリ
test/                            # Vitest (Workers ランタイム上で実行)
drizzle/migrations/              # 生成されたマイグレーション
shopify.app.toml                 # Shopify CLI 用アプリ設定
.graphqlrc.ts                    # GraphQL Codegen 設定
eslint.config.ts                 # ESLint (flat config)
vitest.config.ts                 # Vitest + vitest-pool-workers 設定
.mcp.json                        # Shopify Dev MCP (プロジェクトスコープ)
.github/workflows/ci.yml         # CI (lint / typecheck / test / build)
.claude/
├── rules/                       # コーディング・ライティング規約
├── skills/shopify-cloudflare-scaffold/  # 雛形生成スキル (本雛形の生成元)
└── settings.json
```
