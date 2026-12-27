import Responsive from '../lib/Responsive'
import Desktop from './generated/ScheduleDesktopPage'
import Mobile from './generated/ScheduleMobilePage'

export default function SchedulePage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
