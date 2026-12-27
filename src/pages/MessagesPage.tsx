import Responsive from '../lib/Responsive'
import Desktop from './generated/MessagesDesktopPage'
import Mobile from './generated/MessagesMobilePage'

export default function MessagesPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
