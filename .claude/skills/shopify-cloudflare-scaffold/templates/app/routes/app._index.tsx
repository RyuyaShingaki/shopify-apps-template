import { createShopify } from '~/shopify.server';

import type { Route } from './+types/app._index';

export async function loader({ request, context }: Route.LoaderArgs) {
  const shopify = createShopify(context.cloudflare.env);
  const { admin } = await shopify.authenticate.admin(request);

  // Admin GraphQL の利用例。`npm run graphql-codegen` を実行すると
  // `#graphql` 付きのクエリからレスポンス型が生成される (app/types/)。
  const response = await admin.graphql(
    `#graphql
      query shopInfo {
        shop {
          name
          myshopifyDomain
        }
      }`,
  );
  const { data } = await response.json();

  return { shop: data?.shop };
}

export default function AppIndex({ loaderData }: Route.ComponentProps) {
  const { shop } = loaderData;
  const shopInfo = shop ? (
    <p>
      ストア: {shop.name} ({shop.myshopifyDomain})
    </p>
  ) : null;

  return (
    <main>
      <h1>Shopify App</h1>
      <p>埋め込みアプリのホーム画面です。</p>
      {shopInfo}
    </main>
  );
}
