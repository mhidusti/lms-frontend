import Responsive from '../lib/Responsive'
import Desktop from './generated/P80'
import Mobile from './generated/P81'

export default function AttendancePage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
