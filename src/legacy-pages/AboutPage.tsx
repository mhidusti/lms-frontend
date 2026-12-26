import Responsive from '../lib/Responsive'
import Desktop from './generated/P17'
import Mobile from './generated/P18'

export default function AboutPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
