import Responsive from '../lib/Responsive'
import Desktop from './generated/P11'
import Mobile from './generated/P12'

export default function HomePage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
