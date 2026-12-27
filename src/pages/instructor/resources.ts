import type { Field, Resource } from '../../components/instructor/ResourcePage'

const title: Field = { name: 'title', label: 'عنوان' }
const course: Field = { name: 'courseId', label: 'دوره', from: 'courses' }
const note = (name: string, label: string): Field => ({ name, label, type: 'textarea', optional: true })

export const resources: Resource[] = [
  { name: 'courses', title: 'دوره‌های من', fields: [title, note('description', 'توضیحات'), { name: 'status', label: 'وضعیت', options: ['پیش‌نویس', 'منتشرشده', 'غیرفعال'] }] },
  { name: 'lessons', title: 'سرفصل‌ها و جلسات آموزشی', note: 'بارگذاری فایل به سرور ذخیره‌سازی نیاز دارد؛ فعلاً لینک ویدیو و منبع ثبت می‌شود.', fields: [course, title, { name: 'video', label: 'لینک ویدیو', type: 'url', optional: true }, { name: 'file', label: 'لینک منبع', type: 'url', optional: true }] },
  { name: 'classes', title: 'برنامه کلاس‌ها', note: 'برگزاری کلاس زنده به سرویس ارتباط زنده نیاز دارد و هنوز متصل نیست.', fields: [course, title, { name: 'date', label: 'تاریخ', type: 'date' }, { name: 'time', label: 'ساعت', type: 'time' }, { name: 'status', label: 'وضعیت', options: ['برنامه‌ریزی‌شده', 'برگزارشده', 'لغوشده'] }] },
  { name: 'students', title: 'دانشجویان دوره‌ها', note: 'درخواست ثبت‌نام و پروفایل دانشجو به API نیاز دارد؛ فعلاً فهرست دستی است.', fields: [{ name: 'title', label: 'نام دانشجو' }, course] },
  { name: 'assignments', title: 'تکالیف', note: 'دریافت و تصحیح پاسخ دانشجو به API نیاز دارد.', fields: [course, title, { name: 'deadline', label: 'مهلت تحویل', type: 'date' }, note('description', 'شرح')] },
  { name: 'exams', title: 'آزمون‌ها', note: 'برگزاری آزمون و دریافت نتایج به API نیاز دارد.', fields: [course, title, { name: 'date', label: 'تاریخ', type: 'date' }] },
  { name: 'grades', title: 'نمرات و بازخورد', fields: [{ name: 'studentId', label: 'دانشجو', from: 'students' }, title, { name: 'score', label: 'نمره', type: 'number' }, note('feedback', 'بازخورد')] },
  { name: 'announcements', title: 'اطلاعیه‌ها', note: 'اطلاعیه ثبت می‌شود، اما ارسال آن به دانشجو و پیام‌رسانی به API نیاز دارد.', fields: [course, title, note('body', 'متن')] },
  { name: 'profile', title: 'پروفایل و سوابق تدریس', note: 'تصویر پروفایل و تنظیمات حساب به API نیاز دارد.', fields: [{ name: 'title', label: 'نام کامل' }, { name: 'expertise', label: 'تخصص' }, note('history', 'سوابق تدریس')] },
]
