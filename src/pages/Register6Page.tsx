import Responsive from '../lib/Responsive'
import Desktop from './generated/RegisterWelcomeDesktopPage'
import Mobile from './generated/RegisterWelcomeMobilePage'

export default function Register6Page() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
