import { drizzle, type PostgresJsDatabase } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from './schema'

// Lazy on purpose: the actual Postgres connection (and the DATABASE_URL
// check) only happens on first real use, not at module import. Next.js's
// build-time page-data collection imports every route's module graph --
// including this file, via any page that imports `db` -- even for
// force-dynamic pages that only query at request time. An eager
// connection here breaks `next build` whenever DATABASE_URL isn't set
// yet (e.g. before Supabase is provisioned) even though nothing actually
// needed the database during that build.
let cached: PostgresJsDatabase<typeof schema> | undefined

function getDb(): PostgresJsDatabase<typeof schema> {
  if (!cached) {
    const url = process.env.DATABASE_URL
    if (!url) {
      throw new Error('Missing required environment variable: DATABASE_URL')
    }
    // Transaction-mode pooling (Supabase Supavisor) doesn't support
    // prepared statements.
    const client = postgres(url, { prepare: false })
    cached = drizzle(client, { schema })
  }
  return cached
}

export const db: PostgresJsDatabase<typeof schema> = new Proxy({} as PostgresJsDatabase<typeof schema>, {
  get(_target, prop, receiver) {
    return Reflect.get(getDb(), prop, receiver)
  },
})
