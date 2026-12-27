import Responsive from '../lib/Responsive'
import Desktop from './generated/TeachersDesktopPage'
import Mobile from './generated/TeachersMobilePage'

export default function TeachersPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
