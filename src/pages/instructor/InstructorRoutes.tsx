import { Route, Routes } from 'react-router-dom'
import InstructorLayout from '../../components/instructor/InstructorLayout'
import ResourcePage from '../../components/instructor/ResourcePage'
import AttendancePage from './AttendancePage'
import DashboardPage from './DashboardPage'
import LoginPage from './LoginPage'
import { resources } from './resources'

export default function InstructorRoutes() {
  return (
    <Routes>
      <Route path="login" element={<LoginPage />} />
      <Route element={<InstructorLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="attendance" element={<AttendancePage />} />
        {resources.map((r) => <Route key={r.name} path={r.name} element={<ResourcePage key={r.name} {...r} />} />)}
        <Route path="*" element={<p>این صفحه پیدا نشد.</p>} />
      </Route>
    </Routes>
  )
}
