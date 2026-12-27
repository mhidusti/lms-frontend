import Responsive from '../lib/Responsive'
import Desktop from './generated/ExamSessionDesktopPage'
import Mobile from './generated/ExamSessionMobilePage'

export default function ExamTakePage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
