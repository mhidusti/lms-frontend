import Responsive from '../lib/Responsive'
import Desktop from './generated/AssignmentsDesktopPage'
import Mobile from './generated/AssignmentsMobilePage'

export default function AssignmentsPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
