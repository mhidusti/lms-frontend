import { useEffect, type SyntheticEvent } from 'react'

/**
 * اجرای اسکریپت تعاملی خروجی طراحی (تب‌ها، مودال‌ها، سبد خرید و ...) بعد از رندر صفحه.
 * با eval غیرمستقیم در scope سراسری اجرا می‌شود تا توابع برای onClick های درون‌خطی در دسترس باشند.
 */
export function useLegacyScript(code: string): void {
  useEffect(() => {
    try {
      ;(0, eval)(code)
    } catch (err) {
      console.error('[legacy-script]', err)
    }
  }, [code])
}

/** اجرای کد رویدادهای درون‌خطی (onclick="...") با `this` برابر با عنصر. */
export function runInline(code: string, e: SyntheticEvent): void {
  try {
    new Function('event', code).call(e.currentTarget, e.nativeEvent)
  } catch (err) {
    console.error('[inline-handler]', err)
  }
}
