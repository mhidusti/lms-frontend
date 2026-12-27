import Responsive from '../lib/Responsive'
import Desktop from './generated/LoginDesktopPage'
import Mobile from './generated/LoginMobilePage'

export default function LoginPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
