import { Outlet, useRouteError } from 'react-router';
import { boundary } from '@shopify/shopify-app-react-router/server';

import { createShopify } from '~/shopify.server';

import type { Route } from './+types/app';

export async function loader({ request, context }: Route.LoaderArgs) {
  const shopify = createShopify(context.cloudflare.env);
  await shopify.authenticate.admin(request);
  return null;
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary() {
  return boundary.error(useRouteError());
}

export const headers: Route.HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
