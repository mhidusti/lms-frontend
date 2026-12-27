/// <reference types="vite/client" />
import { lazy, Suspense, useEffect, useState, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, Route, Routes, useLocation, useNavigate } from "react-router-dom";

import.meta.glob("./**/*.css", { eager: true });
const files = import.meta.glob<{ default: ComponentType }>("./pages/generated/*.tsx");
// شماره طرح هر فایل
const numbers: Record<string, number> = {"CoursesDesktopPage": 1, "CoursesMobilePage": 2, "ProductDesignCategoryDesktopPage": 3, "ProductDesignCategoryMobilePage": 4, "UiDesignCourseDetailsDesktopPage": 6, "UiDesignCourseDetailsMobilePage": 7, "PlatformDesktopPage": 8, "PlatformTabletPage": 9, "PlatformMobilePage": 10, "HomeDesktopPage": 11, "HomeMobilePage": 12, "TeachersDesktopPage": 13, "TeachersMobilePage": 14, "TeacherProfileDesktopPage": 15, "TeacherProfileMobilePage": 16, "AboutDesktopPage": 17, "AboutMobilePage": 18, "ContactDesktopPage": 19, "ContactMobilePage": 20, "BlogDesktopPage": 21, "BlogMobilePage": 22, "ArticleDesktopPage": 23, "ArticleMobilePage": 24, "SearchDesktopPage": 25, "SearchMobilePage": 26, "LoginDesktopPage": 27, "LoginMobilePage": 28, "OtpLoginDesktopPage": 29, "OtpLoginMobilePage": 30, "ForgotPasswordDesktopPage": 31, "ForgotPasswordMobilePage": 32, "ResetPasswordDesktopPage": 33, "ResetPasswordMobilePage": 34, "LogoutDesktopPage": 35, "LogoutMobilePage": 36, "RegisterAccountTypeDesktopPage": 37, "RegisterAccountTypeMobilePage": 38, "RegisterStudentInfoDesktopPage": 39, "RegisterStudentInfoMobilePage": 40, "RegisterPhoneVerificationDesktopPage": 41, "RegisterPhoneVerificationMobilePage": 42, "RegisterEmailVerificationDesktopPage": 43, "RegisterEmailVerificationMobilePage": 44, "RegisterProfileSetupDesktopPage": 45, "RegisterProfileSetupMobilePage": 46, "RegisterWelcomeDesktopPage": 47, "RegisterWelcomeMobilePage": 48, "StudentDashboardDesktopPage": 49, "StudentDashboardTabletPage": 50, "StudentDashboardMobilePage": 51, "MyCoursesDesktopPage": 52, "MyCoursesMobilePage": 53, "CourseOverviewDesktopPage": 54, "CourseOverviewMobilePage": 55, "ClassWaitingRoomDesktopPage": 56, "ClassWaitingRoomMobilePage": 57, "ClassEndedDesktopPage": 58, "ClassEndedMobilePage": 59, "ClassRecordingsDesktopPage": 60, "ClassRecordingsMobilePage": 61, "LiveClassDesktopPage": 62, "LiveClassMobilePage": 63, "AssignmentsDesktopPage": 64, "AssignmentsMobilePage": 65, "AssignmentDetailsDesktopPage": 66, "AssignmentDetailsMobilePage": 67, "ExamsDesktopPage": 68, "ExamsMobilePage": 69, "ExamInfoDesktopPage": 70, "ExamInfoMobilePage": 71, "ExamSessionDesktopPage": 72, "ExamSessionMobilePage": 73, "ExamResultDesktopPage": 74, "ExamResultMobilePage": 75, "GradesDesktopPage": 76, "GradesMobilePage": 77, "ScheduleDesktopPage": 78, "ScheduleMobilePage": 79, "AttendanceDesktopPage": 80, "AttendanceMobilePage": 81, "MessagesDesktopPage": 82, "MessagesMobilePage": 83, "AnnouncementsDesktopPage": 84, "AnnouncementsMobilePage": 85};
const pages: Record<number, ComponentType> = {};
for (const [path, load] of Object.entries(files)) pages[numbers[path.split("/").pop()!.replace(".tsx", "")]] = lazy(load);

const titles: string[] = ["دوره‌های تخصصی", "دوره‌های تخصصی (موبایل)", "طراحی محصول و تجربه کاربری", "طراحی محصول و تجربه کاربری (موبایل)", "طراحی محصول و تجربه کاربری (موبایل)", "اصول طراحی رابط کاربری و دیزاین‌سیستم", "جزئیات دوره (موبایل)", "آکادمی نوین — پلتفرم کلاس آنلاین و مدیریت آموزش", "آکادمی نوین (تبلت) — پلتفرم کلاس آنلاین", "آکادمی نوین (موبایل) — پلتفرم کلاس آنلاین", "آکادمی نوین — کلاس آنلاین، پکیج‌ها و دوره‌های تخصصی", "آکادمی نوین (موبایل) — فروش پکیج و دوره", "اساتید و مدرسان", "اساتید و مدرسان (موبایل)", "پروفایل مدرس: دکتر سارا محمدی", "پروفایل مدرس (موبایل)", "درباره ما", "درباره ما (موبایل)", "تماس با ما", "تماس با ما (موبایل)", "وبلاگ", "وبلاگ (موبایل)", "مقاله", "مقاله (موبایل)", "نتایج جست‌وجو", "نتایج جست‌وجو (موبایل)", "ورود به حساب", "ورود به حساب (موبایل)", "ورود با رمز یک‌بارمصرف", "ورود با رمز یک‌بارمصرف (موبایل)", "فراموشی رمز عبور", "فراموشی رمز عبور (موبایل)", "تعیین رمز عبور جدید", "تعیین رمز عبور جدید (موبایل)", "خروج از حساب", "خروج از حساب (موبایل)", "ثبت‌نام — مرحله ۱: نوع حساب", "ثبت‌نام — مرحله ۱ (موبایل)", "ثبت‌نام — مرحله ۲: اطلاعات فردی", "ثبت‌نام — مرحله ۲ (موبایل)", "ثبت‌نام — مرحله ۳: تایید موبایل", "ثبت‌نام — مرحله ۳ (موبایل)", "ثبت‌نام — مرحله ۴: تایید ایمیل", "ثبت‌نام — مرحله ۴ (موبایل)", "ثبت‌نام — مرحله ۵: تکمیل پروفایل", "ثبت‌نام — مرحله ۵ (موبایل)", "ثبت‌نام — مرحله ۶: خوش‌آمدگویی", "ثبت‌نام — مرحله ۶ (موبایل)", "داشبورد دانش‌پذیر", "داشبورد دانش‌پذیر — تبلت (۷۶۸)", "داشبورد دانش‌پذیر — موبایل (۳۹۰)", "دوره‌های من", "دوره‌های من — موبایل (۳۹۰)", "نمای کلی دوره", "نمای کلی دوره — موبایل (۳۹۰)", "ورود به کلاس و اتاق انتظار", "ورود به کلاس — موبایل (۳۹۰)", "پایان کلاس", "پایان کلاس — موبایل (۳۹۰)", "ویدیوهای ضبط‌شده", "ویدیوهای ضبط‌شده — موبایل (۳۹۰)", "کلاس زنده", "کلاس زنده — موبایل (۳۹۰)", "تکالیف", "تکالیف — موبایل (۳۹۰)", "جزئیات تکلیف", "جزئیات تکلیف — موبایل (۳۹۰)", "آزمون‌ها", "آزمون‌ها — موبایل (۳۹۰)", "اطلاعات آزمون", "اطلاعات آزمون — موبایل (۳۹۰)", "صفحه آزمون (حالت تمرکز)", "صفحه آزمون — موبایل (۳۹۰)", "نتیجه آزمون", "نتیجه آزمون — موبایل (۳۹۰)", "نمرات و کارنامه", "نمرات و کارنامه — موبایل (۳۹۰)", "برنامه کلاسی", "برنامه کلاسی — موبایل (۳۹۰)", "تاریخچه حضور و غیاب", "تاریخچه حضور و غیاب — موبایل (۳۹۰)", "پیام‌ها", "پیام‌ها — موبایل (۳۹۰)", "اطلاعیه‌ها", "اطلاعیه‌ها — موبایل (۳۹۰)"];

// آدرس، دسکتاپ، موبایل، تبلت
const routes = `home 8 10 9
packages 11 12
courses 1 2
categories/product-design 3 4
courses/ui-design-system 6 7
teachers 13 14
teachers/sara-mohammadi 15 16
about 17 18
contact 19 20
blog 21 22
blog/design-system 23 24
search 25 26
login 27 28
login/otp 29 30
forgot-password 31 32
reset-password 33 34
logout 35 36
register/1 37 38
register/2 39 40
register/3 41 42
register/4 43 44
register/5 45 46
register/6 47 48
student/dashboard 49 51 50
student/my-courses 52 53
student/course-overview 54 55
live-classroom/waiting 56 57
live-classroom/ended 58 59
student/recordings 60 61
live-classroom/room 62 63
student/assignments 64 65
student/assignments/detail 66 67
student/exams 68 69
student/exams/info 70 71
student/exams/take 72 73
student/exams/result 74 75
student/grades 76 77
student/schedule 78 79
student/attendance 80 81
student/messages 82 83
student/announcements 84 85`.split("\n").map((line) => {
  const [path, ...nums] = line.split(" ");
  const [desktop, mobile, tablet] = nums.map(Number);
  return { path: `/${path}`, desktop, mobile, tablet };
});

// لینک‌هایی که فقط به لندینگ اشاره می‌کنند، بر اساس متنشان به صفحه درست می‌روند
const links: [string, string][] = [
  ["وبلاگ", "/blog"], ["ویدیو", "/student/recordings"], ["آزمون", "/student/exams"],
  ["ورود به کلاس", "/live-classroom/waiting"], ["کلاس آنلاین", "/live-classroom/waiting"],
  ["ثبت‌نام", "/login"], ["ورود", "/login"], ["دوره", "/courses"], ["تعرفه", "/packages"],
  ["پکیج", "/packages"], ["اساتید", "/teachers"], ["درباره", "/about"], ["تماس", "/contact"],
  ["آکادمی نوین", "/"],
];

function Screen({ desktop, mobile, tablet }: { desktop: number; mobile: number; tablet?: number }) {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const update = () => setWidth(window.innerWidth);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  const n = width < 768 ? mobile : width < 1024 && tablet ? tablet : desktop;
  const Page = pages[n] ?? pages[desktop];
  return Page ? <Page /> : <p style={{ padding: 24 }}>صفحه طرح {n} پیدا نشد.</p>;
}

function Index() {
  return (
    <main style={{ maxWidth: 640, margin: "0 auto", padding: 24, lineHeight: 2.4 }}>
      <h1>همه صفحات ({routes.length})</h1>
      {routes.map((r) => (
        <div key={r.path}>
          <Link to={r.path} style={{ textDecoration: "underline" }}>{titles[r.desktop - 1]}</Link>
          <small dir="ltr" style={{ marginInlineStart: 12, opacity: 0.6 }}>{r.path}</small>
        </div>
      ))}
    </main>
  );
}

function Shell() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest("a");
      if (!a || !/^\/?(#.*)?$/.test(a.getAttribute("href") ?? "")) return;
      const to = links.find(([word]) => a.textContent?.includes(word))?.[1];
      if (!to) return;
      e.preventDefault();
      navigate(to);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [navigate]);
  useEffect(() => window.scrollTo(0, 0), [pathname]);

  return (
    <Suspense fallback={<p style={{ padding: 24 }}>در حال بارگذاری…</p>}>
      <Routes>
        {routes.map((r) => <Route key={r.path} path={r.path} element={<Screen {...r} />} />)}
        <Route path="*" element={<Index />} />
      </Routes>
      {pathname !== "/" && (
        <Link to="/" style={{ position: "fixed", bottom: 12, left: 12, zIndex: 9999, background: "#263B50", color: "#fff", padding: "8px 14px", borderRadius: 8 }}>فهرست صفحات</Link>
      )}
    </Suspense>
  );
}

createRoot(document.getElementById("root")!).render(<BrowserRouter><Shell /></BrowserRouter>);
