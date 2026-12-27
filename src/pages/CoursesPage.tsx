import Responsive from '../lib/Responsive'
import Desktop from './generated/CoursesDesktopPage'
import Mobile from './generated/CoursesMobilePage'

export default function CoursesPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
