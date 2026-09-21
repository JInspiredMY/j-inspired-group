import { pgTable, pgEnum, uuid, text, boolean, timestamp } from 'drizzle-orm/pg-core'
import { PILLAR_SLUGS } from '../lib/pillars'

// R1 — Destination Registry (design brief v1.4 Appendix A).
// Matches lib/pillars.ts's 5 pillars via slug, not a duplicated/mutable
// table -- the pillar list itself is still owned by lib/pillars.ts.
export const pillarEnum = pgEnum('pillar', PILLAR_SLUGS)

export const destinationStatusEnum = pgEnum('destination_status', ['draft', 'published'])

export const destinations = pgTable('destinations', {
  id: uuid('id').primaryKey().defaultRandom(),
  slug: text('slug').notNull().unique(),
  name: text('name').notNull(),
  pillar: pillarEnum('pillar').notNull(),
  summary: text('summary').notNull(),
  body: text('body').notNull().default(''),
  heroImageUrl: text('hero_image_url'),
  status: destinationStatusEnum('status').notNull().default('draft'),
  isAnchorFocus: boolean('is_anchor_focus').notNull().default(false),
  createdByClerkUserId: text('created_by_clerk_user_id').notNull(),
  updatedByClerkUserId: text('updated_by_clerk_user_id').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
})

export type Destination = typeof destinations.$inferSelect
export type NewDestination = typeof destinations.$inferInsert
