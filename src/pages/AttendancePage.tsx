import Responsive from '../lib/Responsive'
import Desktop from './generated/AttendanceDesktopPage'
import Mobile from './generated/AttendanceMobilePage'

export default function AttendancePage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
