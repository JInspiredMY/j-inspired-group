import DestinationForm from '@/components/admin/DestinationForm'
import { createDestination } from '../actions'

export default function NewDestinationPage() {
  return (
    <div>
      <h1>New destination</h1>
      <DestinationForm action={createDestination} submitLabel="Create" />
    </div>
  )
}
