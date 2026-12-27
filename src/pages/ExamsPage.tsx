import Responsive from '../lib/Responsive'
import Desktop from './generated/ExamsDesktopPage'
import Mobile from './generated/ExamsMobilePage'

export default function ExamsPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
