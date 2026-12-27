import Responsive from '../lib/Responsive'
import Desktop from './generated/HomeDesktopPage'
import Mobile from './generated/HomeMobilePage'

export default function HomePage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
