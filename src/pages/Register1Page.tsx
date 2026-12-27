import Responsive from '../lib/Responsive'
import Desktop from './generated/RegisterAccountTypeDesktopPage'
import Mobile from './generated/RegisterAccountTypeMobilePage'

export default function Register1Page() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
