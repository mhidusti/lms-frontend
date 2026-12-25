import Responsive from '../lib/Responsive'
import Desktop from './generated/P1'
import Mobile from './generated/P2'

export default function CoursesPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
