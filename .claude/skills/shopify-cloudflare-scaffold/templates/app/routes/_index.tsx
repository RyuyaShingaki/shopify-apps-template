import { redirect } from 'react-router';

import type { Route } from './+types/_index';

export function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  if (url.searchParams.get('shop')) {
    throw redirect(`/app?${url.searchParams.toString()}`);
  }
  return null;
}

export default function Index() {
  return (
    <main>
      <h1>Shopify App</h1>
      <p>Shopify 管理画面からアプリを開いてください。</p>
    </main>
  );
}
