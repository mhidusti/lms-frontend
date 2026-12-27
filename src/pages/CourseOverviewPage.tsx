import Responsive from '../lib/Responsive'
import Desktop from './generated/CourseOverviewDesktopPage'
import Mobile from './generated/CourseOverviewMobilePage'

export default function CourseOverviewPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
