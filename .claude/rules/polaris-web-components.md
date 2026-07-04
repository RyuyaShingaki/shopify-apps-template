---
description: Polaris Web Components usage rules — all UI must be built with Polaris components
paths: ["**/*.tsx", "**/*.jsx"]
---

# Polaris Web Components Rules

## 基本方針

- **全ての UI は Polaris コンポーネントで構築する**
- 素の HTML 要素（`<div>`, `<span>`, `<button>` 等）は原則禁止
- Polaris に存在しないコンポーネントが必要な場合のみ、理由をコメントで明記した上で例外とする

## HTML 要素 → Polaris 対応表

| 禁止する素の HTML | 使用する Polaris コンポーネント |
|---|---|
| `<div>` | `<Box>`, `<BlockStack>`, `<InlineStack>`, `<Card>`, `<Section>` |
| `<span>` | `<Text>`, `<Badge>`, `<Box>` |
| `<button>` | `<Button>` |
| `<input>` | `<TextField>`, `<Checkbox>`, `<RadioButton>`, `<Select>`, `<RangeSlider>` |
| `<textarea>` | `<TextField multiline>` |
| `<select>` | `<Select>`, `<Combobox>`, `<Autocomplete>` |
| `<img>` | `<Thumbnail>`, `<Avatar>` |
| `<a>` | `<Link>`, `<Button url="...">` |
| `<p>` | `<Text as="p">` |
| `<h1>`〜`<h6>` | `<Text as="h1" variant="heading2xl">` 等 |
| `<ul>` / `<li>` | `<List>`, `<List.Item>` |
| `<table>` | `<DataTable>`, `<IndexTable>` |
| `<form>` | `<Form>` |
| `<label>` | 各フォームコンポーネントの `label` prop で指定 |
| `<hr>` | `<Divider>` |
| `<nav>` | `<Navigation>` |
| `<header>` | `<Page>` の `title` / `primaryAction` prop |
| `<footer>` | `<PageActions>` |
| `<modal>` / dialog | `<Modal>` |
| `<toast>` / snackbar | `<Toast>` |
| `<progress>` | `<ProgressBar>`, `<Spinner>` |

## レイアウト

- ページ全体のレイアウトは `<Page>` でラップする
- カード形式のコンテンツは `<Card>` を使用する
- 縦方向の余白・整列は `<BlockStack>` で管理する
- 横方向の余白・整列は `<InlineStack>` で管理する
- 細かい余白・サイズ調整は `<Box>` の `padding` / `margin` prop を使う（独自 CSS は禁止）

## スタイリング

- カスタム CSS・インラインスタイル（`style={{}}`）は原則禁止
- 色・スペーシング・タイポグラフィは Polaris のデザイントークンを使う
- Polaris トークンは CSS カスタムプロパティ（`--p-color-*`, `--p-space-*` 等）で参照する

## AppProvider

- アプリのルートで必ず `<AppProvider>` でラップする
- `i18n` は `@shopify/polaris/locales/en.json` を最低限設定する

## ESLint との連携

- `no-restricted-elements` ルールで素の HTML 要素を禁止し、Polaris の代替をエラーメッセージで案内する
- 設定は `eslint.config.*` に記載する（`eslint.md` 参照）
