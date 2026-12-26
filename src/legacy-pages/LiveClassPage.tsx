import Responsive from '../lib/Responsive'
import Desktop from './generated/P62'
import Mobile from './generated/P63'

export default function LiveClassPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
