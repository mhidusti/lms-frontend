import Responsive from '../lib/Responsive'
import Desktop from './generated/ForgotPasswordDesktopPage'
import Mobile from './generated/ForgotPasswordMobilePage'

export default function ForgotPasswordPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
