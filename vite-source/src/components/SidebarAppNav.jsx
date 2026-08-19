'use client';

import React from 'react';
const Link = ({href, children, ...props}) => <a href={href} {...props}>{children}</a>;
import { usePathname } from 'next/navigation';
import styles from '@/app/usr/usr.module.css';
import { DashboardIcon, ActivityIcon, DeathIcon } from '@/components/NavIcons';
import { SidebarContext } from '@/app/usr/UserLayoutClient';

export default function SidebarAppNav({ children, items = [], title = 'Aplikasi & Modul', showPortalHome = true }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(true);
  const { collapsed } = React.useContext(SidebarContext);

  const isActivePath = (href) => pathname === href || (href === '/usr' && pathname === '/usr');
  const hasContent = (items && items.length > 0) || Boolean(children);

  return (
    <div className={styles.navGroupWrapper}>
      {showPortalHome && (
        <Link
          href="/usr"
          className={`${styles.navItem} ${isActivePath('/usr') ? styles.active : ''}`}
          title={collapsed ? 'Dashboard Utama' : undefined}
        >
          {isActivePath('/usr') ? <div className={styles.activeIndicator} /> : null}
          <span className={styles.navAppIcon}>
            <DashboardIcon />
          </span>
          {!collapsed && <span className={styles.navLabel}>Dashboard Utama</span>}
        </Link>
      )}



      {/* EMBEDDED MODULE SIDE NAV */}
      {hasContent && title !== 'Aplikasi & Modul' && (
        <div className={styles.navSectionGroup}>
          {title && !collapsed && (
            <div 
              className={styles.navSectionHeader} 
              onClick={() => setIsOpen(!isOpen)}
              style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
            >
              <span className={styles.navSectionTitleText}>{title}</span>
              <span className={`${styles.navSectionChevron} ${isOpen ? styles.open : ''}`}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </span>
            </div>
          )}

          {(isOpen || collapsed) && (
            <div className={styles.navItemsList}>
              {items && items.length > 0 && items.map((item, index) => {
                const active = item.exact 
                  ? pathname === item.href 
                  : (pathname === item.href || pathname.startsWith(`${item.href}/`));
                return (
                  <Link
                    key={item.href || index}
                    href={item.href}
                    className={`${styles.navItem} ${active ? styles.active : ''}`}
                    title={collapsed ? item.label : undefined}
                  >
                    {active ? <div className={styles.activeIndicator} /> : null}
                    {item.icon ? (
                      <span className={styles.navAppIcon}>{item.icon}</span>
                    ) : null}
                    {!collapsed && <span className={styles.navLabel}>{item.label}</span>}
                  </Link>
                );
              })}

              {children}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
