import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

// نکته: عمداً StrictMode استفاده نشده است؛ اسکریپت‌های تعاملی طراحی (lib/legacy.ts)
// باید فقط یک‌بار به‌ازای هر نمایش صفحه اجرا شوند.
ReactDOM.createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)
