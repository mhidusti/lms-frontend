import Responsive from '../lib/Responsive'
import Desktop from './generated/MyCoursesDesktopPage'
import Mobile from './generated/MyCoursesMobilePage'

export default function MyCoursesPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
