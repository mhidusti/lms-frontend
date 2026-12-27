import Responsive from '../lib/Responsive'
import Desktop from './generated/ProductDesignCategoryDesktopPage'
import Mobile from './generated/ProductDesignCategoryMobilePage'

export default function CourseDetailPage() {
  return <Responsive desktop={Desktop} mobile={Mobile} />
}
