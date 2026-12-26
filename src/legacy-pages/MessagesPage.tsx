import Responsive from '../lib/Responsive'
import Desktop from './generated/P82'
import Mobile from './generated/P83'

export default function MessagesPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
