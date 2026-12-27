import Responsive from '../lib/Responsive'
import Desktop from './generated/ClassEndedDesktopPage'
import Mobile from './generated/ClassEndedMobilePage'

export default function ClassEndedPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
