import Responsive from '../lib/Responsive'
import Desktop from './generated/ExamResultDesktopPage'
import Mobile from './generated/ExamResultMobilePage'

export default function ExamResultPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
