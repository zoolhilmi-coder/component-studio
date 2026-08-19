'use client';

import { usePathname } from 'next/navigation';
import styles from '../app/usr/usr.module.css';

const titleMap = {
  '/usr': 'Dashboard',
  '/usr/profile': 'Profile',
  '/usr/laporan-aktiviti': (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
      <div className={styles.mainTitle}>LAPORAN DAN PEMANTAUAN AKTIVITI DALAM 24 JAM</div>
      <div className={styles.subTitle}>SYSTEM ADMINISTRATOR DASHBOARD • Global Enterprise</div>
    </div>
  ),
  '/usr/penyakit-berjangkit': 'Penyakit Berjangkit',
  '/usr/kematian-harian': 'Kematian Harian',
};

export default function PageTitle() {
  const pathname = usePathname();
  
  // Get the title from the map, or fall back to a capitalized version of the last segment
  let title = titleMap[pathname];
  
  if (!title) {
    const segments = pathname.split('/').filter(Boolean);
    const lastSegment = segments[segments.length - 1];
    if (lastSegment) {
      title = lastSegment
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    } else {
      title = 'Dashboard';
    }
  }

  return (
    <div className={styles.pageTitle}>
      {typeof title === 'string' ? <h1 className={styles.mainTitle}>{title}</h1> : title}
    </div>
  );
}
