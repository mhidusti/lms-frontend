import Responsive from '../lib/Responsive'
import Desktop from './generated/ClassRecordingsDesktopPage'
import Mobile from './generated/ClassRecordingsMobilePage'

export default function RecordingsPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
