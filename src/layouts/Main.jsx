
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

export default function Main() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app-shell">
      <Navbar />

      <main className="page" key={pathname}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
