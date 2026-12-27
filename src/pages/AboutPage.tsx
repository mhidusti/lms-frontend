import Responsive from '../lib/Responsive'
import Desktop from './generated/AboutDesktopPage'
import Mobile from './generated/AboutMobilePage'

export default function AboutPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
