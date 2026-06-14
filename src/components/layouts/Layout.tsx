// src/components/layouts/Layout.tsx

import { Outlet } from 'react-router-dom';
import Navbar from './NavBar';
import Footer from './Footer';
import Header from './Header';
import styles from '../../styles/Layout.module.css';

function Layout() {
  return (
    <div className={styles.layout}>
      <Header />
      <div className={styles.body}>
        <aside className={styles.sidebar}>
          <Navbar />
        </aside>
        <main>
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default Layout;