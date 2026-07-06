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
    <s-paragraph>
      ストア: {shop.name} ({shop.myshopifyDomain})
    </s-paragraph>
  ) : null;

  return (
    <s-page heading="Shopify App">
      <s-section heading="ホーム">
        <s-paragraph>埋め込みアプリのホーム画面です。</s-paragraph>
        {shopInfo}
      </s-section>
    </s-page>
  );
}
