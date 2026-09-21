import { PILLARS, PILLAR_SLUGS } from '@/lib/pillars'
import type { Destination } from '@/db/schema'

type Props = {
  action: (formData: FormData) => void
  defaultValues?: Pick<Destination, 'name' | 'pillar' | 'summary' | 'body' | 'heroImageUrl'>
  submitLabel: string
}

// Shared by app/admin/destinations/new and .../[id]/edit -- keeps the field
// set and pillar options in one place rather than duplicated per page.
export default function DestinationForm({ action, defaultValues, submitLabel }: Props) {
  return (
    <form action={action} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 640 }}>
      <label>
        Name
        <input name="name" required defaultValue={defaultValues?.name} style={{ display: 'block', width: '100%' }} />
      </label>

      <label>
        Pillar
        <select name="pillar" required defaultValue={defaultValues?.pillar} style={{ display: 'block', width: '100%' }}>
          <option value="" disabled>
            Select a pillar
          </option>
          {PILLAR_SLUGS.map((slug, i) => (
            <option key={slug} value={slug}>
              {PILLARS[i].title}
            </option>
          ))}
        </select>
      </label>

      <label>
        Summary
        <textarea
          name="summary"
          required
          rows={2}
          defaultValue={defaultValues?.summary}
          style={{ display: 'block', width: '100%' }}
        />
      </label>

      <label>
        Body
        <textarea
          name="body"
          rows={8}
          defaultValue={defaultValues?.body ?? ''}
          style={{ display: 'block', width: '100%' }}
        />
      </label>

      <label>
        Hero image URL
        <input
          name="heroImageUrl"
          type="url"
          defaultValue={defaultValues?.heroImageUrl ?? ''}
          style={{ display: 'block', width: '100%' }}
        />
      </label>

      <button type="submit">{submitLabel}</button>
    </form>
  )
}
