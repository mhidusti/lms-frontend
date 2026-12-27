import Responsive from '../lib/Responsive'
import Desktop from './generated/LiveClassDesktopPage'
import Mobile from './generated/LiveClassMobilePage'

export default function LiveClassPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
