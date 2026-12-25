import Responsive from '../lib/Responsive'
import Desktop from './generated/P70'
import Mobile from './generated/P71'

export default function ExamInfoPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
