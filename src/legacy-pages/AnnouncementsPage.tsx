import Responsive from '../lib/Responsive'
import Desktop from './generated/P84'
import Mobile from './generated/P85'

export default function AnnouncementsPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
