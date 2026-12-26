import Responsive from '../lib/Responsive'
import Desktop from './generated/P78'
import Mobile from './generated/P79'

export default function SchedulePage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
