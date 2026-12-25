import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import NotFoundPage from './pages/NotFoundPage'

const HomePage = lazy(() => import('./pages/HomePage'))
const PlatformPage = lazy(() => import('./pages/PlatformPage'))
const CoursesPage = lazy(() => import('./pages/CoursesPage'))
const CourseDetailPage = lazy(() => import('./pages/CourseDetailPage'))
const CourseDetailDesignSystemPage = lazy(() => import('./pages/CourseDetailDesignSystemPage'))
const TeachersPage = lazy(() => import('./pages/TeachersPage'))
const TeacherProfilePage = lazy(() => import('./pages/TeacherProfilePage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const BlogPage = lazy(() => import('./pages/BlogPage'))
const ArticlePage = lazy(() => import('./pages/ArticlePage'))
const SearchPage = lazy(() => import('./pages/SearchPage'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const LoginOtpPage = lazy(() => import('./pages/LoginOtpPage'))
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage'))
const ResetPasswordPage = lazy(() => import('./pages/ResetPasswordPage'))
const LogoutPage = lazy(() => import('./pages/LogoutPage'))
const Register1Page = lazy(() => import('./pages/Register1Page'))
const Register2Page = lazy(() => import('./pages/Register2Page'))
const Register3Page = lazy(() => import('./pages/Register3Page'))
const Register4Page = lazy(() => import('./pages/Register4Page'))
const Register5Page = lazy(() => import('./pages/Register5Page'))
const Register6Page = lazy(() => import('./pages/Register6Page'))
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const MyCoursesPage = lazy(() => import('./pages/MyCoursesPage'))
const CourseOverviewPage = lazy(() => import('./pages/CourseOverviewPage'))
const ClassJoinPage = lazy(() => import('./pages/ClassJoinPage'))
const ClassEndedPage = lazy(() => import('./pages/ClassEndedPage'))
const RecordingsPage = lazy(() => import('./pages/RecordingsPage'))
const LiveClassPage = lazy(() => import('./pages/LiveClassPage'))
const AssignmentsPage = lazy(() => import('./pages/AssignmentsPage'))
const AssignmentDetailPage = lazy(() => import('./pages/AssignmentDetailPage'))
const ExamsPage = lazy(() => import('./pages/ExamsPage'))
const ExamInfoPage = lazy(() => import('./pages/ExamInfoPage'))
const ExamTakePage = lazy(() => import('./pages/ExamTakePage'))
const ExamResultPage = lazy(() => import('./pages/ExamResultPage'))
const GradesPage = lazy(() => import('./pages/GradesPage'))
const SchedulePage = lazy(() => import('./pages/SchedulePage'))
const AttendancePage = lazy(() => import('./pages/AttendancePage'))
const MessagesPage = lazy(() => import('./pages/MessagesPage'))
const AnnouncementsPage = lazy(() => import('./pages/AnnouncementsPage'))

function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-warm-white text-jade-deep font-body">
      در حال بارگذاری…
    </div>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<Loading />}>
        <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/platform" element={<PlatformPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/product-design" element={<CourseDetailPage />} />
        <Route path="/courses/ui-design-system" element={<CourseDetailDesignSystemPage />} />
        <Route path="/teachers" element={<TeachersPage />} />
        <Route path="/teachers/sara-mohammadi" element={<TeacherProfilePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/article" element={<ArticlePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/login/otp" element={<LoginOtpPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/logout" element={<LogoutPage />} />
        <Route path="/register/1" element={<Register1Page />} />
        <Route path="/register/2" element={<Register2Page />} />
        <Route path="/register/3" element={<Register3Page />} />
        <Route path="/register/4" element={<Register4Page />} />
        <Route path="/register/5" element={<Register5Page />} />
        <Route path="/register/6" element={<Register6Page />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/dashboard/courses" element={<MyCoursesPage />} />
        <Route path="/dashboard/courses/overview" element={<CourseOverviewPage />} />
        <Route path="/class/join" element={<ClassJoinPage />} />
        <Route path="/class/ended" element={<ClassEndedPage />} />
        <Route path="/dashboard/recordings" element={<RecordingsPage />} />
        <Route path="/class/live" element={<LiveClassPage />} />
        <Route path="/dashboard/assignments" element={<AssignmentsPage />} />
        <Route path="/dashboard/assignments/detail" element={<AssignmentDetailPage />} />
        <Route path="/dashboard/exams" element={<ExamsPage />} />
        <Route path="/dashboard/exams/info" element={<ExamInfoPage />} />
        <Route path="/exam/take" element={<ExamTakePage />} />
        <Route path="/dashboard/exams/result" element={<ExamResultPage />} />
        <Route path="/dashboard/grades" element={<GradesPage />} />
        <Route path="/dashboard/schedule" element={<SchedulePage />} />
        <Route path="/dashboard/attendance" element={<AttendancePage />} />
        <Route path="/dashboard/messages" element={<MessagesPage />} />
        <Route path="/dashboard/announcements" element={<AnnouncementsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  )
}
