'use client';
import React from 'react';

/**
 * Standard Enterprise System Footer Component
 */
export default function Footer({
  theme = 'light',
  scheme = 'teal',
  systemName = 'Sistem Pengurusan Global Enterprise (EMS)',
  version = 'v2.4.0-build.82',
  uptime = '99.98% Normal',
  className = '',
  style = {},
}) {
  const isDark = theme === 'dark';

  return (
    <footer
      className={`ems-footer ${className}`}
      style={{
        width: '100%',
        padding: '14px 20px',
        background: isDark ? '#131B2A' : '#FFFFFF',
        border: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid #E2E8F0',
        borderRadius: '12px',
        boxShadow: isDark ? '0 4px 16px rgba(0,0,0,0.25)' : '0 2px 6px rgba(15, 23, 42, 0.03)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        fontSize: '0.72rem',
        color: isDark ? '#94A3B8' : '#64748B',
        fontFamily: 'inherit',
        ...style
      }}
    >
      {/* Left info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981', display: 'inline-block', boxShadow: '0 0 6px rgba(16, 185, 129, 0.6)' }} />
          <span style={{ fontWeight: '600', color: isDark ? '#F8FAFC' : '#0F172A' }}>
            Pelayan BMP Global Enterprise:
          </span>
          <span>{uptime}</span>
        </div>
        <span style={{ opacity: 0.4 }}>|</span>
        <div>{systemName}</div>
      </div>

      {/* Right links & Version */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span
          style={{
            fontFamily: 'ui-monospace, monospace',
            fontSize: '0.66rem',
            padding: '2px 7px',
            borderRadius: '4px',
            background: isDark ? 'rgba(255,255,255,0.06)' : '#F1F5F9',
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : '#E2E8F0'}`,
            color: isDark ? '#CBD5E1' : '#475569',
          }}
        >
          {version}
        </span>
        <span style={{ opacity: 0.8 }}>
          Hak Cipta Terpelihara © {new Date().getFullYear()} Unit IT Global Enterprise
        </span>
      </div>
    </footer>
  );
}
