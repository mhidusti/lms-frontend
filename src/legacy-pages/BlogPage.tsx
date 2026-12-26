import Responsive from '../lib/Responsive'
import Desktop from './generated/P21'
import Mobile from './generated/P22'

export default function BlogPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
