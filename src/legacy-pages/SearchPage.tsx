import Responsive from '../lib/Responsive'
import Desktop from './generated/P25'
import Mobile from './generated/P26'

export default function SearchPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
