import Responsive from '../lib/Responsive'
import Desktop from './generated/OtpLoginDesktopPage'
import Mobile from './generated/OtpLoginMobilePage'

export default function LoginOtpPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
