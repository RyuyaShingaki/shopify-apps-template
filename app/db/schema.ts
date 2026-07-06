import { index, sqliteTable, text } from 'drizzle-orm/sqlite-core';

// Shopify のセッションを保存するテーブル。
// セッションは `Session.toPropertyArray()` でシリアライズした JSON を `data` に格納する。
// `id` と `shop` は検索に使うため独立したカラムとして持つ。
export const shopifySession = sqliteTable(
  'shopify_session',
  {
    id: text('id').primaryKey(),
    shop: text('shop').notNull(),
    data: text('data').notNull(),
  },
  (table) => [
    // findSessionsByShop / webhook でのショップ単位の削除で使う。
    index('shopify_session_shop_idx').on(table.shop),
  ],
);
