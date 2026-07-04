import '@shopify/shopify-api/adapters/cf-worker';
import { env } from 'cloudflare:test';
import { Session } from '@shopify/shopify-api';
import { describe, expect, it } from 'vitest';

import { createSessionStorage } from '~/d1-session-storage.server';

function buildSession(id: string, shop: string) {
  return new Session({
    id,
    shop,
    state: 'state',
    isOnline: false,
    accessToken: 'access-token',
    scope: 'write_products',
  });
}

describe('createSessionStorage', () => {
  it('セッションを保存して読み出せる', async () => {
    const storage = createSessionStorage(env.DB);
    const session = buildSession('offline_test-shop', 'test-shop.myshopify.com');

    expect(await storage.storeSession(session)).toBe(true);

    const loaded = await storage.loadSession(session.id);
    expect(loaded?.toObject()).toEqual(session.toObject());
  });

  it('同じ ID で保存すると上書きされる', async () => {
    const storage = createSessionStorage(env.DB);
    const session = buildSession('offline_test-shop', 'test-shop.myshopify.com');
    await storage.storeSession(session);

    const updated = buildSession('offline_test-shop', 'test-shop.myshopify.com');
    updated.scope = 'write_products,read_orders';
    await storage.storeSession(updated);

    const loaded = await storage.loadSession(session.id);
    expect(loaded?.scope).toBe('write_products,read_orders');
  });

  it('存在しない ID は undefined を返す', async () => {
    const storage = createSessionStorage(env.DB);
    expect(await storage.loadSession('missing')).toBeUndefined();
  });

  it('deleteSession / deleteSessions でセッションを削除できる', async () => {
    const storage = createSessionStorage(env.DB);
    const sessionA = buildSession('session-a', 'a.myshopify.com');
    const sessionB = buildSession('session-b', 'b.myshopify.com');
    const sessionC = buildSession('session-c', 'c.myshopify.com');
    await storage.storeSession(sessionA);
    await storage.storeSession(sessionB);
    await storage.storeSession(sessionC);

    expect(await storage.deleteSession(sessionA.id)).toBe(true);
    expect(await storage.loadSession(sessionA.id)).toBeUndefined();

    expect(await storage.deleteSessions([sessionB.id, sessionC.id])).toBe(true);
    expect(await storage.loadSession(sessionB.id)).toBeUndefined();
    expect(await storage.loadSession(sessionC.id)).toBeUndefined();
  });

  it('findSessionsByShop は該当ショップのセッションのみ返す', async () => {
    const storage = createSessionStorage(env.DB);
    const target = buildSession('offline_target', 'target.myshopify.com');
    const other = buildSession('offline_other', 'other.myshopify.com');
    await storage.storeSession(target);
    await storage.storeSession(other);

    const found = await storage.findSessionsByShop('target.myshopify.com');
    expect(found).toHaveLength(1);
    expect(found[0]?.id).toBe('offline_target');
  });
});
