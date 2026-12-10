import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { PortalProvider } from './context/PortalContext'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import CoursesPage from './pages/CoursesPage'
import ProfilePage from './pages/ProfilePage'
import RecordsPage from './pages/RecordsPage'
import ExamsPage from './pages/ExamsPage'
import AIDashboardPage from './pages/AIDashboardPage'
import DocumentsPage from './pages/DocumentsPage'
import ServicesPage from './pages/ServicesPage'
import NoticesPage from './pages/NoticesPage'

export default function App() {
  return (
    <PortalProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/records" element={<RecordsPage />} />
            <Route path="/exams" element={<ExamsPage />} />
            <Route path="/ai-insights" element={<AIDashboardPage />} />
            <Route path="/documents" element={<DocumentsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/notices" element={<NoticesPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </PortalProvider>
  )
}
