import { useSyncExternalStore, type ComponentType } from 'react'

type Mode = 'desktop' | 'tablet' | 'mobile'

const DESKTOP = '(min-width: 1024px)'
const TABLET = '(min-width: 768px)'

function subscribe(cb: () => void) {
  const a = window.matchMedia(DESKTOP)
  const b = window.matchMedia(TABLET)
  a.addEventListener('change', cb)
  b.addEventListener('change', cb)
  return () => {
    a.removeEventListener('change', cb)
    b.removeEventListener('change', cb)
  }
}

function getMode(): Mode {
  if (window.matchMedia(DESKTOP).matches) return 'desktop'
  if (window.matchMedia(TABLET).matches) return 'tablet'
  return 'mobile'
}

interface Props {
  desktop: ComponentType
  mobile: ComponentType
  tablet?: ComponentType
}

/** هر صفحه سه طرح مستقل (دسکتاپ، تبلت، موبایل) دارد؛ این کامپوننت طرح مناسب عرض صفحه را رندر می‌کند. */
export default function Responsive({ desktop: Desktop, tablet: Tablet, mobile: Mobile }: Props) {
  const mode = useSyncExternalStore(subscribe, getMode, () => 'desktop' as Mode)
  if (mode === 'desktop') return <Desktop />
  if (mode === 'tablet') return Tablet ? <Tablet /> : <Mobile />
  return <Mobile />
}
