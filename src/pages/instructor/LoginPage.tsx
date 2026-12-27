import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { authService } from '../../services/auth'
import { card, input, primary } from '../../components/instructor/ui'

export default function InstructorLoginPage() {
  const [id, setId] = useState('')
  const navigate = useNavigate()
  async function submit(e: FormEvent) {
    e.preventDefault()
    await authService.login(id.trim(), 'teacher')
    navigate('/instructor')
  }
  return (
    <main dir="rtl" className="grid min-h-screen place-items-center bg-warm-white p-4">
      <form onSubmit={submit} className={`${card} flex w-full max-w-sm flex-col gap-3 text-navy`}>
        <h1 className="font-title text-title-lg">ورود استاد</h1>
        <p className="rounded bg-gold-tint p-2">ورود آزمایشی است و احراز هویت واقعی نیست.</p>
        <label>ایمیل یا موبایل<input required value={id} onChange={(e) => setId(e.target.value)} className={input} /></label>
        <button type="submit" className={primary}>ورود</button>
      </form>
    </main>
  )
}
