import type { ReactNode } from 'react';
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from 'react-router';

import type { Route } from './+types/root';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* App Bridge / Polaris Web Components を CDN から読み込むため事前接続する */}
        <link rel="preconnect" href="https://cdn.shopify.com/" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  if (isRouteErrorResponse(error)) {
    return (
      <main>
        <h1>{error.status}</h1>
        <p>{error.statusText || 'ページを表示できません。'}</p>
      </main>
    );
  }

  // 内部実装の詳細をユーザーに見せないため、想定外のエラーはログにのみ出力する。
  // eslint-disable-next-line no-console
  console.error(error);
  return (
    <main>
      <h1>エラー</h1>
      <p>予期しないエラーが発生しました。</p>
    </main>
  );
}
