import { Session } from '@shopify/shopify-api';
import type { SessionStorage } from '@shopify/shopify-app-session-storage';
import { eq, inArray } from 'drizzle-orm';

import { createDb } from '~/db/client.server';
import { shopifySession } from '~/db/schema';

type SessionPropertyArray = [string, string | number | boolean][];

// D1 + Drizzle を使った Shopify セッションストレージ。
// `@shopify/shopify-app-session-storage` の SessionStorage インターフェースを実装する。
export function createSessionStorage(d1: D1Database): SessionStorage {
  const db = createDb(d1);

  return {
    async storeSession(session: Session): Promise<boolean> {
      const data = JSON.stringify(session.toPropertyArray(true));
      await db
        .insert(shopifySession)
        .values({ id: session.id, shop: session.shop, data })
        .onConflictDoUpdate({
          target: shopifySession.id,
          set: { shop: session.shop, data },
        });
      return true;
    },

    async loadSession(id: string): Promise<Session | undefined> {
      const rows = await db
        .select()
        .from(shopifySession)
        .where(eq(shopifySession.id, id))
        .limit(1);
      const row = rows.at(0);
      if (!row) {
        return undefined;
      }
      const entries = JSON.parse(row.data) as SessionPropertyArray;
      return Session.fromPropertyArray(entries, true);
    },

    async deleteSession(id: string): Promise<boolean> {
      await db.delete(shopifySession).where(eq(shopifySession.id, id));
      return true;
    },

    async deleteSessions(ids: string[]): Promise<boolean> {
      await db.delete(shopifySession).where(inArray(shopifySession.id, ids));
      return true;
    },

    async findSessionsByShop(shop: string): Promise<Session[]> {
      const rows = await db
        .select()
        .from(shopifySession)
        .where(eq(shopifySession.shop, shop));
      return rows.map((row) =>
        Session.fromPropertyArray(JSON.parse(row.data) as SessionPropertyArray, true),
      );
    },
  };
}
