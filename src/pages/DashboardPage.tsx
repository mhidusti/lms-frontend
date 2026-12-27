import Responsive from '../lib/Responsive'
import Desktop from './generated/StudentDashboardDesktopPage'
import Mobile from './generated/StudentDashboardMobilePage'
import Tablet from './generated/StudentDashboardTabletPage'

export default function DashboardPage() {
  return <Responsive desktop={Desktop} tablet={Tablet} mobile={Mobile} />
}
