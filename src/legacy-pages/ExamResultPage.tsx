import Responsive from '../lib/Responsive'
import Desktop from './generated/P74'
import Mobile from './generated/P75'

export default function ExamResultPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
