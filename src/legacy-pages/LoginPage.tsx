import Responsive from '../lib/Responsive'
import Desktop from './generated/P27'
import Mobile from './generated/P28'

export default function LoginPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
