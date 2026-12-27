import Responsive from '../lib/Responsive'
import Desktop from './generated/RegisterStudentInfoDesktopPage'
import Mobile from './generated/RegisterStudentInfoMobilePage'

export default function Register2Page() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
