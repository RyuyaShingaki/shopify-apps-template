import { eq } from 'drizzle-orm';

import { createSessionStorage } from '~/d1-session-storage.server';
import { createDb } from '~/db/client.server';
import { shopifySession } from '~/db/schema';
import { createShopify } from '~/shopify.server';

import type { Route } from './+types/webhooks';

export async function action({ request, context }: Route.ActionArgs) {
  const { env } = context.cloudflare;
  const shopify = createShopify(env);
  // HMAC 検証に失敗すると Response を throw する。
  const { topic, shop, session, payload } = await shopify.authenticate.webhook(request);

  switch (topic) {
    case 'APP_UNINSTALLED': {
      // アンインストールで offline トークンは失効するため、
      // 該当ショップのセッションを削除する (残すと再インストール時に古いトークンを掴む)。
      const db = createDb(env.DB);
      await db.delete(shopifySession).where(eq(shopifySession.shop, shop));
      break;
    }
    case 'SCOPES_UPDATE': {
      // スコープ変更 (許可・取り消し) をセッションに反映する。
      if (session) {
        const { current } = payload as { current: string[] };
        session.scope = current.join(',');
        await createSessionStorage(env.DB).storeSession(session);
      }
      break;
    }
    default:
      // その他のトピックの処理はここに実装する。
      break;
  }

  return new Response(null, { status: 200 });
}
