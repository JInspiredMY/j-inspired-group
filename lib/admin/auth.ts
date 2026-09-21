import { auth } from '@clerk/nextjs/server'

// R1 RBAC: two Clerk Organization roles, 'org:admin' and 'org:staff'.
// staff can create/edit; only admin can destroy/publish. No customer-facing
// auth exists -- this gates /admin only. See design brief v1.4 Appendix A.
//
// Until a Clerk Organization is actually provisioned and a role assigned
// (outside this repo), every authenticated user has neither role and is
// correctly denied -- that's the safe default, not a bug.

export type AdminRole = 'staff' | 'admin'

async function currentRole(): Promise<AdminRole | null> {
  const { has } = await auth()
  if (has({ role: 'org:admin' })) return 'admin'
  if (has({ role: 'org:staff' })) return 'staff'
  return null
}

/** Throws if the current user isn't at least staff. Use in every mutating server action. */
export async function requireStaff(): Promise<{ userId: string; role: AdminRole }> {
  const { userId } = await auth()
  if (!userId) throw new Error('Not signed in.')
  const role = await currentRole()
  if (!role) throw new Error('Not authorized for the admin area.')
  return { userId, role }
}

/** Throws unless the current user is admin. Use for destroy/publish actions. */
export async function requireAdmin(): Promise<{ userId: string; role: 'admin' }> {
  const { userId, role } = await requireStaff()
  if (role !== 'admin') throw new Error('This action requires the admin role.')
  return { userId, role }
}
