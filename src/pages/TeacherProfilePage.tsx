import Responsive from '../lib/Responsive'
import Desktop from './generated/TeacherProfileDesktopPage'
import Mobile from './generated/TeacherProfileMobilePage'

export default function TeacherProfilePage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
