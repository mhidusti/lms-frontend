import Responsive from '../lib/Responsive'
import Desktop from './generated/LogoutDesktopPage'
import Mobile from './generated/LogoutMobilePage'

export default function LogoutPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
