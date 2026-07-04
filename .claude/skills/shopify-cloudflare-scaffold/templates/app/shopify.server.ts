import '@shopify/shopify-api/adapters/cf-worker';
import { ApiVersion } from '@shopify/shopify-api';
import { AppDistribution, shopifyApp } from '@shopify/shopify-app-react-router/server';

import { createSessionStorage } from '~/d1-session-storage.server';

// Shopify アプリインスタンスはリクエストごとに生成する。
// シークレットや D1 バインディングが Workers の `env` 経由でしか得られないため。
export function createShopify(env: Env) {
  return shopifyApp({
    apiKey: env.SHOPIFY_API_KEY,
    apiSecretKey: env.SHOPIFY_API_SECRET,
    // 最新の安定 API バージョンに合わせて適宜更新する。
    // 利用可能な値: node -e "console.log(require('@shopify/shopify-api').ApiVersion)"
    apiVersion: ApiVersion.April26,
    scopes: env.SCOPES.split(','),
    appUrl: env.SHOPIFY_APP_URL,
    authPathPrefix: '/auth',
    sessionStorage: createSessionStorage(env.DB),
    distribution: AppDistribution.SingleMerchant,
    isEmbeddedApp: true,
  });
}

export type Shopify = ReturnType<typeof createShopify>;
