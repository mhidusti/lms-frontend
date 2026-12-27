import Responsive from '../lib/Responsive'
import Desktop from './generated/UiDesignCourseDetailsDesktopPage'
import Mobile from './generated/UiDesignCourseDetailsMobilePage'

export default function CourseDetailDesignSystemPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
