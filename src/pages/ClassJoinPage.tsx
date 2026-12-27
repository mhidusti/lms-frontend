import Responsive from '../lib/Responsive'
import Desktop from './generated/ClassWaitingRoomDesktopPage'
import Mobile from './generated/ClassWaitingRoomMobilePage'

export default function ClassJoinPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
