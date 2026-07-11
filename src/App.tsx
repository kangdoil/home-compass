import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { Layout } from '@/components/shared/Layout';
import { OnboardingPage } from '@/pages/OnboardingPage';
import { HomePage } from '@/pages/HomePage';
import { ComparePage } from '@/pages/ComparePage';
import { MyPage } from '@/pages/MyPage';
import { useUserStore } from '@/stores/useUserStore';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const hasPriority = useUserStore((s) => s.hasPriority);
  return hasPriority() ? (
    <Layout>{children}</Layout>
  ) : (
    <Navigate to="/onboarding" replace />
  );
}

function RootRedirect() {
  const hasPriority = useUserStore((s) => s.hasPriority);
  return hasPriority() ? (
    <Navigate to="/home" replace />
  ) : (
    <Navigate to="/onboarding" replace />
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route
          path="/home"
          element={
            <PrivateRoute>
              <HomePage />
            </PrivateRoute>
          }
        />
        <Route
          path="/compare"
          element={
            <PrivateRoute>
              <ComparePage />
            </PrivateRoute>
          }
        />
        <Route
          path="/mypage"
          element={
            <PrivateRoute>
              <MyPage />
            </PrivateRoute>
          }
        />
      </Routes>
      <Toaster position="top-center" richColors />
    </BrowserRouter>
  );
}
