import { ApiType, shopifyApiProject } from '@shopify/api-codegen-preset';

// Admin GraphQL の型生成設定。`npm run graphql-codegen` で
// `app/types/admin.generated.d.ts` を生成し、`admin.graphql()` のレスポンスを型付けする。
// apiVersion は app/shopify.server.ts の ApiVersion と合わせて更新する。
const apiVersion = '2026-04';

const config = {
  schema: `https://shopify.dev/admin-graphql-direct-proxy/${apiVersion}`,
  documents: ['./app/**/*.{ts,tsx}'],
  projects: {
    default: shopifyApiProject({
      apiType: ApiType.Admin,
      apiVersion,
      documents: ['./app/**/*.{ts,tsx}'],
      outputDir: './app/types',
    }),
  },
};

export default config;
