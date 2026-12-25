import Responsive from '../lib/Responsive'
import Desktop from './generated/P58'
import Mobile from './generated/P59'

export default function ClassEndedPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
