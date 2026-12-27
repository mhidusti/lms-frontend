import { repo } from '@/services/instructor'

export const fa = (v: string | number) => String(v).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)])
export const average = (n: number[]) => (n.length ? n.reduce((a, b) => a + b, 0) / n.length : null)
export const attendanceRate = (studentIds: string[]) => {
  const own = repo.list('attendance').filter((a) => studentIds.includes(a.studentId))
  return own.length ? Math.round((own.filter((a) => a.status !== 'غایب' && !a.status.includes('مرخصی')).length / own.length) * 100) : null
}
export const gradeAverage = (studentIds: string[]) =>
  average(repo.list('grades').filter((g) => studentIds.includes(g.studentId)).map((g) => (Number(g.score) / (Number(g.total) || 20)) * 20))
export const percent = (v: number | null) => (v === null ? '—' : `${fa(v)}٪`)
export const score = (v: number | null) => (v === null ? '—' : fa(v.toFixed(1)))

export function downloadCsv(name: string, table: string[][]) {
  const text = table.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob(['\ufeff' + text], { type: 'text/csv;charset=utf-8' }))
  a.download = `${name}.csv`
  a.click()
  URL.revokeObjectURL(a.href)
}
