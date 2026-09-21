import { notFound } from 'next/navigation'
import { eq } from 'drizzle-orm'
import { auth } from '@clerk/nextjs/server'
import { db } from '@/db'
import { destinations } from '@/db/schema'
import DestinationForm from '@/components/admin/DestinationForm'
import { updateDestination, setDestinationStatus, deleteDestination } from '../../actions'

export const dynamic = 'force-dynamic'

export default async function EditDestinationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const [destination] = await db.select().from(destinations).where(eq(destinations.id, id)).limit(1)
  if (!destination) notFound()

  const { has } = await auth()
  const isAdmin = has({ role: 'org:admin' })

  const boundUpdate = updateDestination.bind(null, id)
  const publish = setDestinationStatus.bind(null, id, 'published')
  const unpublish = setDestinationStatus.bind(null, id, 'draft')
  const remove = deleteDestination.bind(null, id)

  return (
    <div>
      <h1>Edit destination</h1>
      <p>
        Status: <strong>{destination.status}</strong> · Slug: <code>{destination.slug}</code>
      </p>

      <DestinationForm action={boundUpdate} defaultValues={destination} submitLabel="Save changes" />

      {isAdmin && (
        <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid #ddd', display: 'flex', gap: '0.75rem' }}>
          {destination.status === 'draft' ? (
            <form action={publish}>
              <button type="submit">Publish</button>
            </form>
          ) : (
            <form action={unpublish}>
              <button type="submit">Unpublish</button>
            </form>
          )}
          <form action={remove}>
            <button type="submit">Delete</button>
          </form>
        </div>
      )}
    </div>
  )
}
