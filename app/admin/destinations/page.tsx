import Link from 'next/link'
import { desc } from 'drizzle-orm'
import { db } from '@/db'
import { destinations } from '@/db/schema'

export const dynamic = 'force-dynamic'

export default async function DestinationsListPage() {
  const rows = await db
    .select()
    .from(destinations)
    .orderBy(desc(destinations.updatedAt))

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Destinations</h1>
        <Link href="/admin/destinations/new">+ New destination</Link>
      </div>

      {rows.length === 0 ? (
        <p>No destinations yet.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>
              <th>Name</th>
              <th>Pillar</th>
              <th>Status</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((d) => (
              <tr key={d.id} style={{ borderBottom: '1px solid #eee' }}>
                <td>
                  <Link href={`/admin/destinations/${d.id}/edit`}>{d.name}</Link>
                </td>
                <td>{d.pillar}</td>
                <td>{d.status}</td>
                <td>{d.updatedAt.toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
