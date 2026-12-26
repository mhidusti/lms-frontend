import Responsive from '../lib/Responsive'
import Desktop from './generated/P54'
import Mobile from './generated/P55'

export default function CourseOverviewPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
