import { Outlet, useRouteError } from 'react-router';
import { AppProvider } from '@shopify/shopify-app-react-router/react';
import { boundary } from '@shopify/shopify-app-react-router/server';

import { createShopify } from '~/shopify.server';

import type { Route } from './+types/app';

export async function loader({ request, context }: Route.LoaderArgs) {
  const shopify = createShopify(context.cloudflare.env);
  await shopify.authenticate.admin(request);
  return { apiKey: context.cloudflare.env.SHOPIFY_API_KEY };
}

export default function App({ loaderData }: Route.ComponentProps) {
  const { apiKey } = loaderData;

  // AppProvider が App Bridge (app-bridge.js) と Polaris Web Components
  // (polaris.js) の script タグを注入する。配下では s-* コンポーネントを使う。
  return (
    <AppProvider embedded apiKey={apiKey}>
      <Outlet />
    </AppProvider>
  );
}

export function ErrorBoundary() {
  return boundary.error(useRouteError());
}

export const headers: Route.HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
