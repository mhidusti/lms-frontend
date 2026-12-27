import Responsive from '../lib/Responsive'
import Desktop from './generated/P49'
import Mobile from './generated/P51'
import Tablet from './generated/P50'

export default function DashboardPage() {
  return <Responsive desktop={Desktop} tablet={Tablet} mobile={Mobile} />
}
