import Responsive from '../lib/Responsive'
import Desktop from './generated/P60'
import Mobile from './generated/P61'

export default function RecordingsPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
