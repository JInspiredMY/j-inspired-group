'use server'

import { eq } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { db } from '@/db'
import { destinations } from '@/db/schema'
import { PILLAR_SLUGS, type PillarSlug } from '@/lib/pillars'
import { requireStaff, requireAdmin } from '@/lib/admin/auth'

function isPillarSlug(value: string): value is PillarSlug {
  return (PILLAR_SLUGS as readonly string[]).includes(value)
}

function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export async function createDestination(formData: FormData) {
  const { userId } = await requireStaff()

  const name = String(formData.get('name') ?? '').trim()
  const pillar = String(formData.get('pillar') ?? '')
  const summary = String(formData.get('summary') ?? '').trim()
  const body = String(formData.get('body') ?? '')
  const heroImageUrl = String(formData.get('heroImageUrl') ?? '').trim() || null

  if (!name) throw new Error('Name is required.')
  if (!isPillarSlug(pillar)) throw new Error('Invalid pillar.')
  if (!summary) throw new Error('Summary is required.')

  const [created] = await db
    .insert(destinations)
    .values({
      slug: slugify(name),
      name,
      pillar,
      summary,
      body,
      heroImageUrl,
      createdByClerkUserId: userId,
      updatedByClerkUserId: userId,
    })
    .returning({ id: destinations.id })

  revalidatePath('/admin/destinations')
  redirect(`/admin/destinations/${created.id}/edit`)
}

export async function updateDestination(id: string, formData: FormData) {
  const { userId } = await requireStaff()

  const name = String(formData.get('name') ?? '').trim()
  const pillar = String(formData.get('pillar') ?? '')
  const summary = String(formData.get('summary') ?? '').trim()
  const body = String(formData.get('body') ?? '')
  const heroImageUrl = String(formData.get('heroImageUrl') ?? '').trim() || null

  if (!name) throw new Error('Name is required.')
  if (!isPillarSlug(pillar)) throw new Error('Invalid pillar.')
  if (!summary) throw new Error('Summary is required.')

  await db
    .update(destinations)
    .set({
      name,
      pillar,
      summary,
      body,
      heroImageUrl,
      updatedByClerkUserId: userId,
      updatedAt: new Date(),
    })
    .where(eq(destinations.id, id))

  revalidatePath('/admin/destinations')
  revalidatePath(`/admin/destinations/${id}/edit`)
}

// Publish/unpublish and delete are admin-only -- staff can create and edit
// content but not make it public or remove it. See lib/admin/auth.ts.

export async function setDestinationStatus(id: string, status: 'draft' | 'published') {
  const { userId } = await requireAdmin()

  await db
    .update(destinations)
    .set({ status, updatedByClerkUserId: userId, updatedAt: new Date() })
    .where(eq(destinations.id, id))

  revalidatePath('/admin/destinations')
  revalidatePath(`/admin/destinations/${id}/edit`)
  // No /travel/[slug] revalidation here -- that route doesn't exist until
  // R4 (routing) lands; add it there, not speculatively here.
}

export async function deleteDestination(id: string) {
  await requireAdmin()

  await db.delete(destinations).where(eq(destinations.id, id))

  revalidatePath('/admin/destinations')
}
