import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';

// Route-level code splitting to reduce unused JS on initial load
const SchedulePage = lazy(() =>
  import('./pages/SchedulePage').then((m) => ({ default: m.SchedulePage }))
);
const MembershipsPage = lazy(() =>
  import('./pages/MembershipsPage').then((m) => ({ default: m.MembershipsPage }))
);
const ProfilePage = lazy(() =>
  import('./pages/ProfilePage').then((m) => ({ default: m.ProfilePage }))
);

const RouteFallback: React.FC = () => (
  <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 font-mono-tech text-xs text-[var(--fg-muted)]">
    Завантаження...
  </div>
);

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/schedule"
              element={
                <Suspense fallback={<RouteFallback />}>
                  <SchedulePage />
                </Suspense>
              }
            />
            <Route
              path="/memberships"
              element={
                <Suspense fallback={<RouteFallback />}>
                  <MembershipsPage />
                </Suspense>
              }
            />
            <Route
              path="/profile"
              element={
                <Suspense fallback={<RouteFallback />}>
                  <ProfilePage />
                </Suspense>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
