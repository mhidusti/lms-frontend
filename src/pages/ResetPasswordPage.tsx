import Responsive from '../lib/Responsive'
import Desktop from './generated/ResetPasswordDesktopPage'
import Mobile from './generated/ResetPasswordMobilePage'

export default function ResetPasswordPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
