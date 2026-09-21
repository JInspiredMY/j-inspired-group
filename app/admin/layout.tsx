import type { ReactNode } from 'react'
import { auth } from '@clerk/nextjs/server'

// middleware.ts already requires sign-in for /admin/:path* (auth.protect()).
// This layout adds the role check -- defense in depth, not a replacement --
// and renders a plain "not authorized" message instead of a redirect loop
// when someone is signed in but has neither the 'org:admin' nor 'org:staff'
// role. See lib/admin/auth.ts.
export default async function AdminLayout({ children }: { children: ReactNode }) {
  const { has } = await auth()
  const isStaff = has({ role: 'org:staff' }) || has({ role: 'org:admin' })

  if (!isStaff) {
    return (
      <main style={{ padding: '3rem 1.5rem', maxWidth: 480 }}>
        <h1>Not authorized</h1>
        <p>
          Your account is signed in but has no admin role assigned. Ask an
          existing admin to add you to the Journey Inspired Staff
          organization in Clerk.
        </p>
      </main>
    )
  }

  return (
    <div>
      <header style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #ddd' }}>
        <nav>
          <a href="/admin/destinations">Destinations</a>
        </nav>
      </header>
      <main style={{ padding: '1.5rem' }}>{children}</main>
    </div>
  )
}
