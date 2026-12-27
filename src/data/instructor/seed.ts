export type Row = { id: string; [field: string]: string }
const rows = (keys: string, lines: string): Row[] =>
  lines.split('\n').map((line) => Object.fromEntries(line.split('|').map((v, i) => [keys.split('|')[i], v])) as Row)

const courses = rows('id|title|code|category|level|start|end|status|description', `c1|طراحی رابط و تجربه کاربری|UX-101|طراحی|متوسط|1405/07/01|1405/11/30|منتشرشده|از پژوهش کاربر تا دیزاین سیستم
c2|توسعه فرانت‌اند با React|FE-201|برنامه‌نویسی|پیشرفته|1405/08/01|1405/12/15|منتشرشده|کامپوننت، هوک و معماری
c3|پایتون و تحلیل داده|PY-110|داده|مقدماتی|1405/09/01|1406/01/20|منتشرشده|مبانی پایتون و Pandas
c4|فیگما پیشرفته|UX-220|طراحی|پیشرفته|1405/11/01|1406/02/01|پیش‌نویس|توکن‌ها و کامپوننت‌ها`)

const names = 'پارسا رضایی،نگار احمدی،امیر کریمی،سارا موسوی،علی حسینی،مریم صادقی،رضا نوری،الهام قاسمی،محمد اکبری،نیلوفر شریفی،حسین رحیمی،زهرا کاظمی،کیان مرادی،هستی جعفری،آرش طاهری،یاسمن باقری،مهدی سلیمانی،ترانه فرهادی،سینا عباسی،پریسا یوسفی،فرهاد زارع،مینا دلاور،بردیا امینی،رها ملکی'.split('،')
const students: Row[] = names.map((title, i) => ({ id: `s${i + 1}`, title, code: `140500${i + 11}`, email: `student${i + 1}@example.com`, phone: `0912000${1000 + i}`, courseId: `c${(i % 3) + 1}`, joined: `1405/0${7 + (i % 3)}/1${i % 9}`, status: i % 11 === 10 ? 'غیرفعال' : 'فعال' }))

const classes: Row[] = [], lessons: Row[] = [], assignments: Row[] = [], exams: Row[] = []
courses.slice(0, 3).forEach((c, i) => {
  ;['1405/09/18', '1405/09/25', '1405/10/02', '1405/10/09'].forEach((date, j) => {
    const title = `${c.code} - جلسه ${j + 1}`
    classes.push({ id: `k${i}${j}`, courseId: c.id, title, date, time: `${16 + i}:00`, end: `${17 + i}:30`, type: 'آنلاین', capacity: '30', link: '', status: j < 3 ? 'برگزارشده' : 'برنامه‌ریزی‌شده' })
    lessons.push({ id: `l${i}${j}`, courseId: c.id, number: String(j + 1), title: `درس ${j + 1}: ${c.title}`, section: j < 2 ? 'مقدمات' : 'تمرین عملی', duration: '90 دقیقه', type: 'ویدیویی', video: '', status: j < 3 ? 'منتشرشده' : 'پیش‌نویس' })
  })
  assignments.push({ id: `a${i}`, courseId: c.id, title: `تمرین عملی ${c.code}`, deadline: `1405/10/1${i}`, total: '20', status: 'فعال', description: 'پروژه کوتاه پایان فصل' })
  exams.push({ id: `e${i}`, courseId: c.id, title: `میان‌ترم ${c.code}`, date: `1405/10/2${i}`, time: '18:00', duration: '60', total: '20', pass: '12', status: 'منتشرشده' })
})

const attendance: Row[] = classes.filter((k) => k.status === 'برگزارشده').flatMap((k, j) =>
  students.filter((s) => s.courseId === k.courseId).map((s, i) => {
    const n = (i * 7 + j * 3) % 11
    const status = n === 0 ? 'غایب' : n === 5 ? 'تأخیر' : n === 8 ? 'مرخصی موجه' : 'حاضر'
    return { id: `${k.id}-${s.id}`, classId: k.id, studentId: s.id, status, time: status === 'غایب' ? '' : k.time, delay: status === 'تأخیر' ? '12' : '', note: '' }
  }))

const grades: Row[] = students.map((s, i) => ({ id: `g${s.id}`, studentId: s.id, title: `تمرین عملی ${courses[i % 3].code}`, score: String(9 + ((i * 7) % 12)), total: '20', date: '1405/10/01', feedback: '' }))

export const seed: Record<string, Row[]> = {
  courses, students, classes, lessons, assignments, exams, attendance, grades,
  announcements: rows('id|courseId|title|date|status|body', `n1|c1|تغییر ساعت کلاس|1405/10/03|منتشرشده|جلسه بعد ساعت ۱۶ برگزار می‌شود.
n2|c2|مهلت تمرین|1405/10/05|منتشرشده|مهلت تمرین عملی را فراموش نکنید.
n3|c3|منبع جدید|1405/10/08|زمان‌بندی‌شده|جزوه Pandas اضافه می‌شود.`),
  profile: [{ id: 'p1', title: 'دکتر سارا محمدی', expertise: 'طراحی محصول', history: 'ده سال تدریس طراحی رابط کاربری' }],
}
