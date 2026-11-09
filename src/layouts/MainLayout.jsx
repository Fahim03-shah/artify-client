import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Tooltip } from 'react-tooltip';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

export default function MainLayout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="page">
        <Outlet />
      </main>
      <Footer />
      <Tooltip id="app-tooltip" place="bottom" style={{ zIndex: 300, borderRadius: 8, fontSize: '0.8rem' }} />
    </>
  );
}
