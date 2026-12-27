import Responsive from '../lib/Responsive'
import Desktop from './generated/P15'
import Mobile from './generated/P16'

export default function TeacherProfilePage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
