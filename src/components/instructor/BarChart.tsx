import { card } from './ui'
import { fa } from './stats'

export default function BarChart({ title, data }: { title: string; data: [string, number][] }) {
  const max = Math.max(1, ...data.map(([, v]) => v))
  return (
    <section className={`${card} flex flex-col gap-2 text-navy`}>
      <h2 className="font-title text-title-md">{title}</h2>
      {data.map(([label, value]) => (
        <div key={label} className="flex items-center gap-2 text-sm">
          <span className="w-32 shrink-0 truncate">{label}</span>
          <div className="h-3 flex-1 rounded-full bg-pale-green"><div className="h-3 rounded-full bg-jade-deep" style={{ width: `${(value / max) * 100}%` }} /></div>
          <span className="w-10 text-left">{fa(Math.round(value * 10) / 10)}</span>
        </div>
      ))}
    </section>
  )
}
