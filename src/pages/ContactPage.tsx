import Responsive from '../lib/Responsive'
import Desktop from './generated/P19'
import Mobile from './generated/P20'

export default function ContactPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
