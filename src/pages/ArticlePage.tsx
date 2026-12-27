import Responsive from '../lib/Responsive'
import Desktop from './generated/ArticleDesktopPage'
import Mobile from './generated/ArticleMobilePage'

export default function ArticlePage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
