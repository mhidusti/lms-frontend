import type { Field, Resource } from './ResourcePage'
import type { Row } from '@/services/instructor'
import { repo } from '@/services/instructor'
import { attendanceRate, fa, gradeAverage, percent, score } from './stats'

const f = (name: string, label: string, extra: Partial<Field> = {}): Field => ({ name, label, ...extra })
const title = f('title', 'عنوان')
const course = f('courseId', 'دوره', { from: 'courses' })
const status = (...options: string[]) => f('status', 'وضعیت', { options })
const opt = (name: string, label: string, type: Field['type'] = 'text') => f(name, label, { type, optional: true })
const count = (name: string, label: string): [string, (r: Row) => string] => [label, (r) => fa(repo.list(name).filter((x) => x.courseId === r.id).length)]

export const resources: Resource[] = [
  { name: 'courses', title: 'دوره‌های من', fields: [title, f('code', 'شناسه'), f('category', 'دسته‌بندی'), f('level', 'سطح', { options: ['مقدماتی', 'متوسط', 'پیشرفته'] }), f('start', 'شروع'), f('end', 'پایان'), status('پیش‌نویس', 'در انتظار انتشار', 'منتشرشده', 'غیرفعال', 'تکمیل‌شده'), opt('description', 'توضیحات', 'textarea')], computed: [count('students', 'دانشجویان'), count('lessons', 'جلسات')] },
  { name: 'lessons', title: 'جلسات آموزشی', fields: [course, f('number', 'شماره', { type: 'number' }), title, f('section', 'سرفصل'), f('duration', 'مدت'), f('type', 'نوع', { options: ['ویدیویی', 'آنلاین', 'حضوری'] }), status('پیش‌نویس', 'منتشرشده'), opt('video', 'لینک ویدیو یا جلسه', 'url')] },
  { name: 'classes', title: 'کلاس‌ها', note: 'برگزاری کلاس زنده به سرویس ارتباط زنده نیاز دارد.', fields: [course, title, f('date', 'تاریخ'), f('time', 'شروع', { type: 'time' }), f('end', 'پایان', { type: 'time' }), f('type', 'نوع', { options: ['آنلاین', 'حضوری'] }), f('capacity', 'ظرفیت', { type: 'number' }), status('برنامه‌ریزی‌شده', 'در حال برگزاری', 'برگزارشده', 'لغوشده', 'به تعویق افتاده'), opt('link', 'لینک ورود', 'url')] },
  { name: 'students', title: 'دانشجویان', fields: [f('title', 'نام'), f('code', 'شناسه دانشجویی'), f('email', 'ایمیل'), f('phone', 'موبایل'), course, f('joined', 'ثبت‌نام'), status('فعال', 'غیرفعال', 'در انتظار تأیید', 'تکمیل‌کننده دوره')], computed: [['حضور', (r) => percent(attendanceRate([r.id]))], ['معدل', (r) => score(gradeAverage([r.id]))]] },
  { name: 'assignments', title: 'تکالیف', fields: [course, title, f('deadline', 'مهلت تحویل'), f('total', 'نمره کل', { type: 'number' }), status('پیش‌نویس', 'فعال', 'بسته‌شده'), opt('description', 'شرح', 'textarea')], computed: [['دانشجویان', (r) => fa(repo.list('students').filter((s) => s.courseId === r.courseId).length)]] },
  { name: 'exams', title: 'آزمون‌ها', fields: [course, title, f('date', 'تاریخ'), f('time', 'ساعت', { type: 'time' }), f('duration', 'مدت (دقیقه)', { type: 'number' }), f('total', 'نمره کل', { type: 'number' }), f('pass', 'حد قبولی', { type: 'number' }), status('پیش‌نویس', 'منتشرشده', 'غیرفعال')] },
  { name: 'grades', title: 'نمرات', fields: [f('studentId', 'دانشجو', { from: 'students' }), f('title', 'آزمون یا تکلیف'), f('score', 'نمره', { type: 'number' }), f('total', 'از', { type: 'number' }), f('date', 'تاریخ'), opt('feedback', 'بازخورد', 'textarea')], computed: [['درصد', (r) => percent(Math.round((Number(r.score) / (Number(r.total) || 20)) * 100))], ['نتیجه', (r) => (Number(r.score) / (Number(r.total) || 20) >= 0.6 ? 'قبول' : 'مردود')]] },
  { name: 'announcements', title: 'اطلاعیه‌ها', note: 'ارسال واقعی به دانشجو به بک‌اند نیاز دارد.', fields: [course, title, f('date', 'تاریخ انتشار'), status('پیش‌نویس', 'زمان‌بندی‌شده', 'منتشرشده'), opt('body', 'متن', 'textarea')] },
  { name: 'profile', title: 'پروفایل استاد', fields: [f('title', 'نام کامل'), f('expertise', 'تخصص'), opt('history', 'سوابق تدریس', 'textarea')] },
]
