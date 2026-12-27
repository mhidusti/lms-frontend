import Responsive from '../lib/Responsive'
import Desktop from './generated/RegisterProfileSetupDesktopPage'
import Mobile from './generated/RegisterProfileSetupMobilePage'

export default function Register5Page() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
