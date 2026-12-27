import { seed, type Row } from '@/data/instructor/seed'
import { storage } from './storage'
import { authService } from './auth'

export type { Row }
// Mock data plus the instructor's own changes, kept per account in this browser.
const key = (name: string) => `instructor:v2:${authService.current()?.id ?? ''}:${name}`
const list = (name: string): Row[] => storage.get<Row[]>(key(name)) ?? seed[name] ?? []

export const repo = {
  list,
  save(name: string, values: Record<string, string>, id?: string) {
    const rows = list(name)
    storage.set(key(name), id ? rows.map((r) => (r.id === id ? { ...r, ...values } : r)) : [...rows, { ...values, id: crypto.randomUUID() }])
  },
  remove(name: string, id: string) { storage.set(key(name), list(name).filter((r) => r.id !== id)) },
}
