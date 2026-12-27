import Responsive from '../lib/Responsive'
import Desktop from './generated/PlatformDesktopPage'
import Mobile from './generated/PlatformMobilePage'
import Tablet from './generated/PlatformTabletPage'

export default function PlatformPage() {
  return <Responsive desktop={Desktop} tablet={Tablet} mobile={Mobile} />
}
