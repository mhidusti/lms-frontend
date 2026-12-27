import Responsive from '../lib/Responsive'
import Desktop from './generated/P64'
import Mobile from './generated/P65'

export default function AssignmentsPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
