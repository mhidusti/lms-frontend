import Responsive from '../lib/Responsive'
import Desktop from './generated/P3'
import Mobile from './generated/P4'

export default function CourseDetailPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
