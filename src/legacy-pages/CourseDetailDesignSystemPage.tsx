import Responsive from '../lib/Responsive'
import Desktop from './generated/P6'
import Mobile from './generated/P7'

export default function CourseDetailDesignSystemPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
