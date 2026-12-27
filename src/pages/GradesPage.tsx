import Responsive from '../lib/Responsive'
import Desktop from './generated/GradesDesktopPage'
import Mobile from './generated/GradesMobilePage'

export default function GradesPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
