import Responsive from '../lib/Responsive'
import Desktop from './generated/RegisterEmailVerificationDesktopPage'
import Mobile from './generated/RegisterEmailVerificationMobilePage'

export default function Register4Page() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
