import { relations } from 'drizzle-orm';
import { integer, pgTable, serial, text, timestamp, doublePrecision, boolean } from 'drizzle-orm/pg-core';

// 1. Users Table
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID
  fullName: text('full_name').notNull(),
  email: text('email').notNull().unique(),
  role: text('role').notNull().default('customer'),
  avatar: text('avatar'),
  createdAt: timestamp('created_at').defaultNow(),
});

// 2. Products Table
export const products = pgTable('products', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  sku: text('sku').notNull().unique(),
  category: text('category').notNull(),
  price: doublePrecision('price').notNull(),
  originalPrice: doublePrecision('original_price'),
  rating: doublePrecision('rating').default(5.0),
  reviewsCount: integer('reviews_count').default(0),
  stock: integer('stock').notNull().default(10),
  minStockAlert: integer('min_stock_alert').notNull().default(5),
  description: text('description').notNull(),
  image: text('image').notNull(),
  version: text('version'),
  downloadUrl: text('download_url'),
  isFeatured: boolean('is_featured').default(false),
  badge: text('badge'),
  createdAt: timestamp('created_at').defaultNow(),
});

// 3. Orders Table
export const orders = pgTable('orders', {
  id: text('id').primaryKey(),
  customerName: text('customer_name').notNull(),
  customerEmail: text('customer_email').notNull(),
  customerPhone: text('customer_phone'),
  address: text('address'),
  city: text('city'),
  country: text('country'),
  total: doublePrecision('total').notNull(),
  status: text('status').notNull().default('Payée'),
  paymentMethod: text('payment_method').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// 4. Order Items Table
export const orderItems = pgTable('order_items', {
  id: serial('id').primaryKey(),
  orderId: text('order_id').notNull().references(() => orders.id, { onDelete: 'cascade' }),
  productId: text('product_id').notNull(),
  name: text('name').notNull(),
  price: doublePrecision('price').notNull(),
  quantity: integer('quantity').notNull(),
  licenseKey: text('license_key'),
});

// 5. Reviews Table
export const reviews = pgTable('reviews', {
  id: serial('id').primaryKey(),
  productId: text('product_id').notNull(),
  userName: text('user_name').notNull(),
  userAvatar: text('user_avatar'),
  rating: integer('rating').notNull(),
  date: text('date').notNull(),
  comment: text('comment').notNull(),
  verifiedPurchase: boolean('verified_purchase').default(true),
});

// 6. Marketing Promo Codes Table
export const promoCodes = pgTable('promo_codes', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(),
  discountPercent: integer('discount_percent').notNull(),
  active: boolean('active').default(true),
  usageCount: integer('usage_count').default(0),
  createdAt: timestamp('created_at').defaultNow(),
});

// Relations
export const ordersRelations = relations(orders, ({ many }) => ({
  items: many(orderItems),
}));

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, {
    fields: [orderItems.orderId],
    references: [orders.id],
  }),
}));
