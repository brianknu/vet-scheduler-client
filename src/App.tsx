import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import ClientLayout from './components/layout/ClientLayout'
import BookingPage from './pages/BookingPage'
import MyAppointmentsPage from './pages/MyAppointmentsPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<ClientLayout />}>
          <Route index element={<Navigate to="/book" replace />} />
          <Route path="book" element={<BookingPage />} />
          <Route path="appointments" element={<MyAppointmentsPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
