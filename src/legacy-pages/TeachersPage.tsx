import Responsive from '../lib/Responsive'
import Desktop from './generated/P13'
import Mobile from './generated/P14'

export default function TeachersPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
