import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import ProtectedRoute from './components/auth/ProtectedRoute';
import LoadingSpinner from './components/shared/LoadingSpinner';
import { useAppDispatch, useAuth } from './hooks/useAuth';
import { fetchMe, setInitialized } from './redux/slices/authSlice';

const Landing = lazy(() => import('./pages/Landing'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const AlgorithmCatalog = lazy(() => import('./pages/AlgorithmCatalog'));
const AlgorithmDetail = lazy(() => import('./pages/AlgorithmDetail'));
const Compare = lazy(() => import('./pages/Compare'));
const History = lazy(() => import('./pages/History'));
const Community = lazy(() => import('./pages/Community'));
const CommunityPost = lazy(() => import('./pages/CommunityPost'));
const Playground = lazy(() => import('./pages/Playground'));
const Profile = lazy(() => import('./pages/Profile'));
const Admin = lazy(() => import('./pages/admin/AdminDashboard'));

export default function App() {
  const dispatch = useAppDispatch();
  const { accessToken, initialized } = useAuth();

  useEffect(() => {
    if (accessToken && !initialized) {
      dispatch(fetchMe());
    } else if (!accessToken && !initialized) {
      dispatch(setInitialized());
    }
  }, [accessToken, initialized, dispatch]);

  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<Landing />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="reset-password/:token" element={<ResetPassword />} />
          <Route path="algorithms" element={<AlgorithmCatalog />} />
          <Route path="algorithms/:slug" element={<AlgorithmDetail />} />
          <Route path="compare" element={<Compare />} />
          <Route path="community" element={<Community />} />
          <Route path="community/:id" element={<CommunityPost />} />
          <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="history" element={<ProtectedRoute><History /></ProtectedRoute>} />
          <Route path="playground" element={<ProtectedRoute><Playground /></ProtectedRoute>} />
          <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="admin" element={<ProtectedRoute adminOnly><Admin /></ProtectedRoute>} />
        </Route>
      </Routes>
    </Suspense>
  );
}
