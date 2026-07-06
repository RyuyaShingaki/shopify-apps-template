import { renderToReadableStream } from 'react-dom/server';
import type { AppLoadContext, EntryContext } from 'react-router';
import { ServerRouter } from 'react-router';
import { isbot } from 'isbot';

import { createShopify } from '~/shopify.server';

export default async function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  routerContext: EntryContext,
  loadContext: AppLoadContext,
): Promise<Response> {
  const shopify = createShopify(loadContext.cloudflare.env);
  // 埋め込みアプリを Shopify 管理画面の iframe で表示するための CSP ヘッダーを付与する。
  shopify.addDocumentResponseHeaders(request, responseHeaders);

  let statusCode = responseStatusCode;
  let shellRendered = false;
  const userAgent = request.headers.get('user-agent');

  const body = await renderToReadableStream(
    <ServerRouter context={routerContext} url={request.url} />,
    {
      // クライアントが切断したらレンダリングを中断する。
      signal: request.signal,
      onError(error: unknown) {
        statusCode = 500;
        if (shellRendered) {
          // SSR ストリーミング中のエラーは Workers のログ (observability) に出力する。
          // eslint-disable-next-line no-console
          console.error(error);
        }
      },
    },
  );
  shellRendered = true;

  if ((userAgent && isbot(userAgent)) || routerContext.isSpaMode) {
    await body.allReady;
  }

  responseHeaders.set('Content-Type', 'text/html');
  return new Response(body, {
    headers: responseHeaders,
    status: statusCode,
  });
}
