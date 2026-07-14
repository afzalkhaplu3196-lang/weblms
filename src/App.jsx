import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';

// Components
import { Landing } from './pages/Landing';
import { NotFound } from './pages/NotFound';
import { SideNav } from './components/SideNav';
import { Login } from './pages/auth/Login';
import { StudentDashboard } from './pages/student/StudentDashboard';
import { Schedule } from './pages/student/Schedule';
import { Grades } from './pages/student/Grades';
import { StudentDiary } from './pages/student/StudentDiary';
import { StudentNoticeBoard } from './pages/student/StudentNoticeBoard';
import { OwnerDashboard } from './pages/owner/OwnerDashboard';
import { Branches } from './pages/owner/Branches';
import { Finances } from './pages/owner/Finances';
import { Staff } from './pages/owner/Staff';
import { TeacherDashboard } from './pages/teacher/TeacherDashboard';
import { Grading } from './pages/teacher/Grading';
import { Attendance } from './pages/teacher/Attendance';
import { Diary } from './pages/teacher/Diary';
import { TeacherSchedule } from './pages/teacher/TeacherSchedule';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { Admissions } from './pages/admin/Admissions';
import { NoticeBoard } from './pages/admin/NoticeBoard';
import { Management } from './pages/admin/Management';
import { Complaints } from './pages/student/Complaints';
import { FeePortal } from './pages/admin/FeePortal';
import { Syllabus } from './pages/shared/Syllabus';
import { Notes } from './pages/shared/Notes';
import { AcademicCalendar } from './pages/shared/AcademicCalendar';
import { Reports } from './pages/admin/Reports';
import { Settings } from './pages/shared/Settings';
import { PrincipalDashboard } from './pages/principal/PrincipalDashboard';

import { Header } from './components/Header';

const DashboardLayout = ({ children, role }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'transparent' }}>
      <Header />
      <main style={{ padding: '24px', flex: 1, overflowY: 'auto' }}>
        {children}
      </main>
    </div>
  );
};

// Protected Route Wrapper
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Very basic role check (can be enhanced)
  if (allowedRoles && user && !allowedRoles.includes(user.role.toLowerCase())) {
    return <Navigate to={`/${user.role.toLowerCase()}`} replace />;
  }

  return children;
};

function App() {
  const { isAuthenticated, user } = useAuthStore();

  return (
    <Routes>
      <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to={`/${user?.role?.toLowerCase() || 'student'}`} replace />} />
      
      {/* Root points to the landing page */}
      <Route path="/" element={<Landing />} />
      
      {/* Student Routes */}
      <Route path="/student/*" element={
        <ProtectedRoute allowedRoles={['student']}>
          <DashboardLayout role="student">
            <Routes>
              <Route path="/" element={<StudentDashboard />} />
              <Route path="/schedule" element={<Schedule />} />
              <Route path="/grades" element={<Grades />} />
              <Route path="/diary" element={<StudentDiary />} />
              <Route path="/notices" element={<StudentNoticeBoard />} />
              <Route path="/requests" element={<Complaints />} />
              <Route path="/syllabus" element={<Syllabus />} />
              <Route path="/notes" element={<Notes />} />
              <Route path="/calendar" element={<AcademicCalendar />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </DashboardLayout>
        </ProtectedRoute>
      } />
      
      {/* Owner Routes */}
      <Route path="/owner/*" element={
        <ProtectedRoute allowedRoles={['owner', 'admin']}>
          <DashboardLayout role="owner">
            <Routes>
              <Route path="/" element={<OwnerDashboard />} />
              <Route path="/branches" element={<Branches />} />
              <Route path="/finances" element={<Finances />} />
              <Route path="/staff" element={<Staff />} />
              <Route path="/notes" element={<Notes />} />
              <Route path="/calendar" element={<AcademicCalendar />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </DashboardLayout>
        </ProtectedRoute>
      } />

      {/* Teacher Routes */}
      <Route path="/teacher/*" element={
        <ProtectedRoute allowedRoles={['teacher']}>
          <DashboardLayout role="teacher">
            <Routes>
              <Route path="/" element={<TeacherDashboard />} />
              <Route path="/grading" element={<Grading />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/diary" element={<Diary />} />
              <Route path="/schedule" element={<TeacherSchedule />} />
              <Route path="/syllabus" element={<Syllabus />} />
              <Route path="/notes" element={<Notes />} />
              <Route path="/calendar" element={<AcademicCalendar />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </DashboardLayout>
        </ProtectedRoute>
      } />

      {/* Admin Routes */}
      <Route path="/admin/*" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <DashboardLayout role="admin">
            <Routes>
              <Route path="/" element={<AdminDashboard />} />
              <Route path="/admissions" element={<Admissions />} />
              <Route path="/fee" element={<FeePortal />} />
              <Route path="/notices" element={<NoticeBoard />} />
              <Route path="/management" element={<Management />} />
              <Route path="/notes" element={<Notes />} />
              <Route path="/calendar" element={<AcademicCalendar />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </DashboardLayout>
        </ProtectedRoute>
      } />

      {/* Principal Routes */}
      <Route path="/principal/*" element={
        <ProtectedRoute allowedRoles={['principal', 'admin']}>
          <DashboardLayout role="principal">
            <Routes>
              <Route path="/" element={<PrincipalDashboard />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/admissions" element={<Admissions />} />
              <Route path="/notices" element={<NoticeBoard />} />
              <Route path="/management" element={<Management />} />
              <Route path="/syllabus" element={<Syllabus />} />
              <Route path="/notes" element={<Notes />} />
              <Route path="/calendar" element={<AcademicCalendar />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </DashboardLayout>
        </ProtectedRoute>
      } />

      {/* 404 Fallback */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
