import Responsive from '../lib/Responsive'
import Desktop from './generated/P8'
import Mobile from './generated/P10'
import Tablet from './generated/P9'

export default function PlatformPage() {
  return <Responsive desktop={Desktop} tablet={Tablet} mobile={Mobile} />
}
