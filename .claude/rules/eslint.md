---
description: ESLint configuration rules for this Shopify custom app project
paths: ["eslint.config.*", ".eslintrc.*", ".eslintrc.js", ".eslintrc.ts", ".eslintrc.json"]
---

# ESLint Configuration Rules

## 設定フォーマット

- ESLint v9 以降の **Flat Config**（`eslint.config.ts` / `eslint.config.js`）を使用する
- レガシー形式（`.eslintrc.*`）は使用禁止

## 必須プラグイン

- `@shopify/eslint-plugin` — Shopify アプリ固有のルールセット
- `eslint-plugin-jsx-a11y` — Polaris コンポーネントのアクセシビリティ担保
- `eslint-plugin-react` / `eslint-plugin-react-hooks` — React / Remix 向け
- `@typescript-eslint/eslint-plugin` — TypeScript ルール

## ルール選択方針

- `@shopify/eslint-plugin` の推奨設定（`plugin:@shopify/typescript`）をベースにする
- ルールを個別に無効化する場合は、その理由をコメントで必ず記載する
- `warn` より `error` を優先し、CI で確実に検知できるようにする
- `no-console` は `error`。ロギングは専用ユーティリティを使う

## Prettier との共存

- `eslint-config-prettier` を必ず最後に適用してフォーマットルールの競合を防ぐ
- フォーマットは Prettier に完全に委譲し、ESLint ではロジック・品質ルールのみ管理する

## ignore パターン

- `node_modules`, `build`, `.cache`, `public/build` は必ず ignore に含める
- Shopify CLI が生成する自動生成ファイル（`app/shopify.server.ts` 等）は適宜 ignore する

## CI との連携

- `eslint --max-warnings 0` で警告ゼロを CI の通過条件にする
