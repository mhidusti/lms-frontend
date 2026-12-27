"use client"
import { useEffect, useState, type ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { authService } from '@/services/auth'

export default function StudentOnly({ children }: { children: ReactNode }) {
  const router = useRouter()
  const path = usePathname()
  const [allowed, setAllowed] = useState(false)
  useEffect(() => {
    if (authService.current()?.role === 'teacher') router.replace('/instructor')
    else setAllowed(true)
  }, [path, router])
  return allowed ? <>{children}</> : null
}
