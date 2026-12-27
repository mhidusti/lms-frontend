import Responsive from '../lib/Responsive'
import Desktop from './generated/RegisterPhoneVerificationDesktopPage'
import Mobile from './generated/RegisterPhoneVerificationMobilePage'

export default function Register3Page() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
