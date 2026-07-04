import { createShopify } from '~/shopify.server';

import type { Route } from './+types/webhooks';

export async function action({ request, context }: Route.ActionArgs) {
  const shopify = createShopify(context.cloudflare.env);
  // HMAC 検証に失敗すると Response を throw する。
  await shopify.authenticate.webhook(request);
  // トピックごとの処理はここに実装する。
  return new Response(null, { status: 200 });
}
