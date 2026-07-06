---
description: Prettier configuration rules for this Shopify custom app project
paths: ["prettier.config.*", ".prettierrc", ".prettierrc.*"]
---

# Prettier Configuration Rules

## 設定フォーマット

- `prettier.config.ts` または `prettier.config.js` を使用する
- `.prettierrc` / `.prettierrc.json` などの JSON 形式は使用禁止 (コメントが書けないため)

## 基本オプション方針

- `semi: true` — セミコロンあり
- `singleQuote: true` — シングルクォートを使用
- `trailingComma: "all"` — 末尾カンマあり (Git diff をクリーンに保つ)
- `printWidth: 100` — 1行の最大幅
- `tabWidth: 2` — インデント幅
- `useTabs: false` — スペースを使用

## JSX

- `jsxSingleQuote: false` — JSX 属性はダブルクォート (HTML 慣習に合わせる)

## ignore パターン

- `.prettierignore` で `node_modules`, `build`, `.cache`, `public/build` を除外する
- Shopify CLI 生成ファイルや自動生成コードは適宜 ignore に追加する

## ESLint との役割分担

- フォーマット (インデント・クォート・改行) は Prettier に完全委譲
- ESLint はロジック・品質ルールのみ担当
- `eslint-config-prettier` で競合を防ぐ (ESLint 側で設定)
