// `shopify app dev` が CLI 経由で渡す環境変数を .dev.vars に反映する (shopify.web.toml の predev)。
// Workers ランタイム (@cloudflare/vite-plugin) の `env` は wrangler.jsonc の vars と
// .dev.vars から構築され process.env を参照しないため、この橋渡しがないと
// トンネル URL 等が Worker 側に届かない。
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const MANAGED_KEYS = ['SHOPIFY_API_KEY', 'SHOPIFY_API_SECRET', 'SHOPIFY_APP_URL', 'SCOPES'];

// HOST は旧名。CLI のバージョンによってはこちらで渡ってくる。
const appUrl = process.env.SHOPIFY_APP_URL ?? process.env.HOST;

if (!process.env.SHOPIFY_API_KEY || !appUrl) {
  console.log(
    '[sync-dev-vars] shopify app dev の環境変数が見つからないためスキップします。' +
      ' (直接 npm run dev した場合は .dev.vars をそのまま使います)',
  );
  process.exit(0);
}

const values = {
  SHOPIFY_API_KEY: process.env.SHOPIFY_API_KEY,
  SHOPIFY_API_SECRET: process.env.SHOPIFY_API_SECRET ?? '',
  SHOPIFY_APP_URL: appUrl,
  SCOPES: process.env.SCOPES ?? '',
};

const devVarsPath = new URL('../.dev.vars', import.meta.url);

// 既存の .dev.vars のうち、CLI が管理する 4 キー以外の行 (コメント含む) は保持する。
const existingLines = existsSync(devVarsPath) ? readFileSync(devVarsPath, 'utf8').split('\n') : [];
const keptLines = existingLines.filter((line) => {
  if (line.trim() === '') {
    return false;
  }
  const key = line.split('=', 1)[0]?.trim() ?? '';
  return !MANAGED_KEYS.includes(key);
});
const managedLines = MANAGED_KEYS.map((key) => `${key}=${values[key]}`);

writeFileSync(devVarsPath, [...keptLines, ...managedLines, ''].join('\n'));
console.log(`[sync-dev-vars] .dev.vars を更新しました (SHOPIFY_APP_URL=${appUrl})`);
