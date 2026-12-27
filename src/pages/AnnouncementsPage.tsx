import Responsive from '../lib/Responsive'
import Desktop from './generated/AnnouncementsDesktopPage'
import Mobile from './generated/AnnouncementsMobilePage'

export default function AnnouncementsPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
