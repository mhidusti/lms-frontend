import Responsive from '../lib/Responsive'
import Desktop from './generated/P23'
import Mobile from './generated/P24'

export default function ArticlePage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
