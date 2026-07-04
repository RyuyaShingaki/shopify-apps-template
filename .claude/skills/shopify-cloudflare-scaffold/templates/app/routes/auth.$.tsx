import { createShopify } from '~/shopify.server';

import type { Route } from './+types/auth.$';

export async function loader({ request, context }: Route.LoaderArgs) {
  const shopify = createShopify(context.cloudflare.env);
  await shopify.authenticate.admin(request);
  return null;
}
