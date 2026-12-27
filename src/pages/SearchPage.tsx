import Responsive from '../lib/Responsive'
import Desktop from './generated/SearchDesktopPage'
import Mobile from './generated/SearchMobilePage'

export default function SearchPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
