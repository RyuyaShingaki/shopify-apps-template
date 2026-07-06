---
description: Polaris Web Components (s-*) usage rules — embedded app UI must be built with s-* components
paths: ["**/*.tsx", "**/*.jsx"]
---

# Polaris Web Components Rules

## 基本方針

- **埋め込みアプリの UI (`app/routes/app.*` 配下) は Polaris Web Components (`s-*`) で構築する**
- `s-*` はグローバル登録されるカスタム要素のため **import 不要**。`@shopify/polaris` 等の React 版 Polaris パッケージは使わない (インストールもしない)
- 型は `@shopify/polaris-types` が提供する (tsconfig の `types` に設定済み)
- コンポーネント本体は `app/routes/app.tsx` の `AppProvider` (`@shopify/shopify-app-react-router/react`) が注入する `app-bridge.js` / `polaris.js` (CDN) で読み込まれる
- **例外**: 管理画面の外で表示されるページ (`_index.tsx` のランディング、`root.tsx` の ErrorBoundary) は Polaris が読み込まれない前提のため、素の HTML を使う

## HTML 要素 → s-* 対応表 (埋め込み UI 内)

| 素の HTML | 使用する Polaris Web Components |
|---|---|
| `<div>` | `<s-box>`, `<s-stack>`, `<s-grid>`, `<s-section>` |
| `<span>` | `<s-text>`, `<s-badge>` |
| `<button>` | `<s-button>` |
| `<input>` | `<s-text-field>`, `<s-number-field>`, `<s-checkbox>`, `<s-switch>` 等 |
| `<textarea>` | `<s-text-area>` |
| `<select>` | `<s-select>` + `<s-option>` |
| `<img>` | `<s-image>`, `<s-thumbnail>`, `<s-avatar>` |
| `<a>` | `<s-link>` |
| `<p>` | `<s-paragraph>` |
| `<h1>`〜`<h6>` | `<s-heading>` または各コンポーネントの `heading` 属性 |
| `<ul>` / `<ol>` / `<li>` | `<s-unordered-list>` / `<s-ordered-list>` / `<s-list-item>` |
| `<table>` | `<s-table>` + `<s-table-header-row>` / `<s-table-body>` 等 |
| `<hr>` | `<s-divider>` |
| ページ全体 | `<s-page heading="...">` + `<s-section>` |
| モーダル | `<s-modal>` |
| スピナー | `<s-spinner>` |
| バナー / 通知 | `<s-banner>`、Toast は App Bridge API |

## 属性の書き方

- prop 名は **camelCase** (`gridTemplateColumns`, `alignItems`)。ハイフン区切りは不可
- boolean 属性 (`disabled`, `loading`, `dismissible`, `checked` 等) はショートハンド可: `<s-button disabled>`
- キーワード文字列属性 (`padding`, `gap`, `tone`, `variant`, `size` 等) は必ず文字列で指定する: `<s-box padding="base">` (`<s-box padding>` は不可)

## レイアウト

- ページ全体は `<s-page heading="...">` でラップし、`<s-section>` で区切る
- 縦横の整列・余白は `<s-stack direction="block|inline" gap="...">` で管理する
- 細かい調整は `<s-box>` の `padding` / `background` / `border` 属性を使う。独自 CSS・インライン `style` は原則禁止

## App Bridge 連携

- Modal / Toast / SaveBar / ResourcePicker などの管理画面統合は App Bridge (`shopify` グローバル) を使う
- ナビゲーションメニューが必要になったら `app.tsx` の `AppProvider` 直下に `<s-app-nav>` + `<s-link>` を置く

## 検証

- s-* を含むコードを生成・変更したら、Shopify Dev MCP の `validate_component_codeblocks` (api: `polaris-app-home`) で検証する
