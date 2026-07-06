---
description: ESLint configuration rules for this Shopify custom app project
paths: ["eslint.config.*", ".eslintrc.*", ".eslintrc.js", ".eslintrc.ts", ".eslintrc.json"]
---

# ESLint Configuration Rules

## 設定フォーマット

- ESLint v9 以降の **Flat Config** (`eslint.config.ts` / `eslint.config.js`) を使用する
- レガシー形式 (`.eslintrc.*`) は使用禁止

## 必須プラグイン

- `@shopify/eslint-plugin` — Shopify 推奨ルールセット (typescript / react 設定に react-hooks・jsx-a11y・typescript-eslint を含む)

## ルール選択方針

- `@shopify/eslint-plugin` の flat config (`shopifyEslintPlugin.configs.typescript` / `.react`) をベースにする
- ルールを個別に無効化する場合は、その理由をコメントで必ず記載する
- `warn` より `error` を優先し、CI で確実に検知できるようにする
- `no-console` は `error`。SSR 中のエラーロギングなど意図的な使用は行単位で disable し理由を書く

## Prettier との共存

- `eslint-config-prettier` を必ず最後に適用してフォーマットルールの競合を防ぐ
- フォーマットは Prettier に完全に委譲し、ESLint ではロジック・品質ルールのみ管理する

## ignore パターン

- `node_modules`, `build`, `.react-router`, `.wrangler` は必ず ignore に含める
- 自動生成物 (`app/types/`, `worker-configuration.d.ts`, `drizzle/migrations/`) も ignore する

## CI との連携

- `eslint --max-warnings 0` で警告ゼロを CI の通過条件にする
