import Responsive from '../lib/Responsive'
import Desktop from './generated/ExamInfoDesktopPage'
import Mobile from './generated/ExamInfoMobilePage'

export default function ExamInfoPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
