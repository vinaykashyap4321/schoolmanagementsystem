import { Navigate, Route, Routes } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import Unauthorized from './pages/Unauthorized';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminStudents from './pages/admin/AdminStudents';
import AdminStaff from './pages/admin/AdminStaff';
import AdminExams from './pages/admin/AdminExams';
import AdminMessages from './pages/admin/AdminMessages';
import StaffDashboard from './pages/staff/StaffDashboard';
import StaffAttendance from './pages/staff/StaffAttendance';
import StaffMarks from './pages/staff/StaffMarks';
import StaffExams from './pages/staff/StaffExams';
import StaffStudents from './pages/staff/StaffStudents';
import StaffMessages from './pages/staff/StaffMessages';
import StudentDashboard from './pages/student/StudentDashboard';
import StudentAttendance from './pages/student/StudentAttendance';
import StudentMarks from './pages/student/StudentMarks';
import StudentExams from './pages/student/StudentExams';
import StudentMessages from './pages/student/StudentMessages';
import StudentProfile from './pages/student/StudentProfile';

const App = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/login" replace />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route path="/unauthorized" element={<Unauthorized />} />

    <Route element={<ProtectedRoute roles={['admin', 'staff', 'student']}><DashboardLayout /></ProtectedRoute>}>
      <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/students" element={<ProtectedRoute roles={['admin']}><AdminStudents /></ProtectedRoute>} />
      <Route path="/admin/staff" element={<ProtectedRoute roles={['admin']}><AdminStaff /></ProtectedRoute>} />
      <Route path="/admin/exams" element={<ProtectedRoute roles={['admin']}><AdminExams /></ProtectedRoute>} />
      <Route path="/admin/messages" element={<ProtectedRoute roles={['admin']}><AdminMessages /></ProtectedRoute>} />

      <Route path="/staff" element={<ProtectedRoute roles={['staff']}><StaffDashboard /></ProtectedRoute>} />
      <Route path="/staff/attendance" element={<ProtectedRoute roles={['staff']}><StaffAttendance /></ProtectedRoute>} />
      <Route path="/staff/marks" element={<ProtectedRoute roles={['staff']}><StaffMarks /></ProtectedRoute>} />
      <Route path="/staff/exams" element={<ProtectedRoute roles={['staff']}><StaffExams /></ProtectedRoute>} />
      <Route path="/staff/students" element={<ProtectedRoute roles={['staff']}><StaffStudents /></ProtectedRoute>} />
      <Route path="/staff/messages" element={<ProtectedRoute roles={['staff']}><StaffMessages /></ProtectedRoute>} />

      <Route path="/student" element={<ProtectedRoute roles={['student']}><StudentDashboard /></ProtectedRoute>} />
      <Route path="/student/attendance" element={<ProtectedRoute roles={['student']}><StudentAttendance /></ProtectedRoute>} />
      <Route path="/student/marks" element={<ProtectedRoute roles={['student']}><StudentMarks /></ProtectedRoute>} />
      <Route path="/student/exams" element={<ProtectedRoute roles={['student']}><StudentExams /></ProtectedRoute>} />
      <Route path="/student/messages" element={<ProtectedRoute roles={['student']}><StudentMessages /></ProtectedRoute>} />
      <Route path="/student/profile" element={<ProtectedRoute roles={['student']}><StudentProfile /></ProtectedRoute>} />
    </Route>
  </Routes>
);

export default App;
