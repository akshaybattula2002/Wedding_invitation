import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { SiteProvider } from './context/SiteContext.jsx';
import Public from './Public.jsx';

const AdminApp = lazy(() => import('./admin/AdminApp.jsx'));

export default function App() {
  return (
    <Routes>
      <Route path="/admin/*" element={<Suspense fallback={<div className="p-8">Loading…</div>}><AdminApp /></Suspense>} />
      <Route path="*" element={<SiteProvider><Public /></SiteProvider>} />
    </Routes>
  );
}
