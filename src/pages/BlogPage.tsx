import Responsive from '../lib/Responsive'
import Desktop from './generated/BlogDesktopPage'
import Mobile from './generated/BlogMobilePage'

export default function BlogPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
