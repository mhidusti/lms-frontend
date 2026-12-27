import Responsive from '../lib/Responsive'
import Desktop from './generated/ContactDesktopPage'
import Mobile from './generated/ContactMobilePage'

export default function ContactPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
