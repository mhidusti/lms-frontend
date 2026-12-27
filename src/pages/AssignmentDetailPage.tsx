import Responsive from '../lib/Responsive'
import Desktop from './generated/AssignmentDetailsDesktopPage'
import Mobile from './generated/AssignmentDetailsMobilePage'

export default function AssignmentDetailPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
