import Responsive from '../lib/Responsive'
import Desktop from './generated/P72'
import Mobile from './generated/P73'

export default function ExamTakePage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
