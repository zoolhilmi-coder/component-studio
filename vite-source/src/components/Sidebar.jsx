'use client';
import React, { useState } from 'react';
const Link = ({href, children, ...props}) => <a href={href} {...props}>{children}</a>;

/**
 * Modern Enterprise Corporate & IT Navigation Sidebar
 */
export default function Sidebar({
  theme = 'light',
  scheme = 'teal',
  activePath = '/preview/ui',
  collapsed = false,
  onToggleCollapse,
  user = { name: 'Mr. Zoolhilmi', role: 'Pegawai Teknologi Maklumat F41', avatar: '👨🏻‍💼' },
  className = '',
  style = {},
}) {
  const isDark = theme === 'dark';
  const [isCollapsed, setIsCollapsed] = useState(collapsed);

  const schemeColors = {
    teal:     { primary: '#0F766E', glow: 'rgba(15, 118, 110, 0.15)', text: '#064E3B', bgLight: '#E6F7F2' },
    sapphire: { primary: '#0284C7', glow: 'rgba(2, 132, 199, 0.15)', text: '#0369A1', bgLight: '#F0F9FF' },
    emerald:  { primary: '#059669', glow: 'rgba(5, 150, 105, 0.15)', text: '#064E3B', bgLight: '#ECFDF5' },
    cobalt:   { primary: '#2563EB', glow: 'rgba(37, 99, 235, 0.15)', text: '#1E3A8A', bgLight: '#EFF6FF' },
    indigo:   { primary: '#4F46E5', glow: 'rgba(79, 70, 229, 0.15)', text: '#3730A3', bgLight: '#EEF2FF' },
    steel:    { primary: '#475569', glow: 'rgba(71, 85, 105, 0.15)', text: '#1E293B', bgLight: '#F8FAFC' },
    sage:     { primary: '#15803D', glow: 'rgba(21, 128, 61, 0.15)', text: '#14532D', bgLight: '#F0FDF4' },
    violet:   { primary: '#7C3AED', glow: 'rgba(124, 58, 237, 0.15)', text: '#4C1D95', bgLight: '#FAF5FF' },
    amber:    { primary: '#D97706', glow: 'rgba(217, 119, 6, 0.15)', text: '#92400E', bgLight: '#FFFBEB' },
    coral:    { primary: '#EA580C', glow: 'rgba(234, 88, 12, 0.15)', text: '#9A3412', bgLight: '#FFF7ED' },
    mocha:    { primary: '#78350F', glow: 'rgba(120, 53, 15, 0.15)', text: '#451A03', bgLight: '#FDF8F3' },
    rose:     { primary: '#E11D48', glow: 'rgba(225, 29, 72, 0.15)', text: '#9F1239', bgLight: '#FFF1F2' },
    ruby:     { primary: '#BE123C', glow: 'rgba(190, 18, 60, 0.15)', text: '#881337', bgLight: '#FFF1F2' },
    obsidian: { primary: '#38BDF8', glow: 'rgba(56, 189, 248, 0.2)', text: '#38BDF8', bgLight: '#1E293B' },
  };

  const accent = schemeColors[scheme] || schemeColors.teal;

  const navGroups = [
    {
      label: 'Utama',
      items: [
        { label: 'Dashboard', icon: '📊', path: '/preview/ui', badge: 'Live' },
        { label: 'Pemetaan IT', icon: '🗺️', path: '/usr/ict/mapping' },
        { label: 'Daftar Pesakit', icon: '🏥', path: '/patients', badge: '12' },
      ]
    },
    {
      label: 'Pengurusan & Log',
      items: [
        { label: 'Tiket Aduan', icon: '🎫', path: '/tickets', badge: '5 Baru', badgeColor: '#EF4444' },
        { label: 'Inventori Peranti', icon: '💻', path: '/devices' },
        { label: 'Audit Keselamatan', icon: '🛡️', path: '/audit' },
      ]
    },
    {
      label: 'Sistem & Konfigurasi',
      items: [
        { label: 'Tetapan Skim', icon: '🎨', path: '/preview/ui?tab=schemes' },
        { label: 'Panduan UI', icon: '📐', path: '/preview/ui?tab=components' },
      ]
    }
  ];

  return (
    <aside
      className={`ems-sidebar ${className}`}
      style={{
        width: isCollapsed ? '64px' : '230px',
        minHeight: '480px',
        background: isDark ? '#131B2A' : '#FFFFFF',
        border: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid #E2E8F0',
        borderRadius: '14px',
        boxShadow: isDark ? '0 8px 24px rgba(0,0,0,0.35)' : '0 2px 10px rgba(15, 23, 42, 0.04)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: isCollapsed ? '12px 6px' : '14px 12px',
        transition: 'width 0.2s cubic-bezier(0.16, 1, 0.3, 1), padding 0.2s ease',
        fontFamily: 'inherit',
        color: isDark ? '#F8FAFC' : '#0F172A',
        ...style
      }}
    >
      {/* ── Top Header Brand ── */}
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: isCollapsed ? 'center' : 'space-between',
            paddingBottom: '12px',
            borderBottom: isDark ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid #F1F5F9',
            marginBottom: '10px',
          }}
        >
          {!isCollapsed && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '6px',
                  background: accent.primary,
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.85rem',
                  fontWeight: '700',
                  boxShadow: `0 2px 6px ${accent.glow}`,
                }}
              >
                +
              </span>
              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: '600', letterSpacing: '-0.01em' }}>
                  EMS Portal
                </div>
                <div style={{ fontSize: '0.62rem', color: isDark ? '#94A3B8' : '#64748B' }}>
                  Global Enterprise
                </div>
              </div>
            </div>
          )}

          {isCollapsed && (
            <span style={{ fontSize: '1.1rem' }}>🏥</span>
          )}

          <button
            type="button"
            onClick={() => setIsCollapsed(p => !p)}
            aria-label="Kecilkan Sidebar"
            style={{
              background: isDark ? '#1E293B' : '#F1F5F9',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : '#E2E8F0'}`,
              borderRadius: '5px',
              padding: '3px 6px',
              color: isDark ? '#94A3B8' : '#64748B',
              cursor: 'pointer',
              fontSize: '0.68rem',
            }}
          >
            {isCollapsed ? '→' : '←'}
          </button>
        </div>

        {/* ── Nav Groups ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {navGroups.map((group, gIdx) => (
            <div key={gIdx}>
              {!isCollapsed && (
                <div
                  style={{
                    fontSize: '0.64rem',
                    fontWeight: '600',
                    textTransform: 'uppercase',
                    color: isDark ? '#64748B' : '#94A3B8',
                    letterSpacing: '0.05em',
                    padding: '2px 8px 4px',
                  }}
                >
                  {group.label}
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                {group.items.map((item, itemIdx) => {
                  const isActive = activePath === item.path;
                  return (
                    <div
                      key={itemIdx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: isCollapsed ? 'center' : 'space-between',
                        padding: isCollapsed ? '8px 0' : '7px 10px',
                        borderRadius: '7px',
                        background: isActive
                          ? (isDark ? 'rgba(56, 189, 248, 0.12)' : accent.bgLight)
                          : 'transparent',
                        color: isActive ? accent.primary : (isDark ? '#CBD5E1' : '#334155'),
                        fontWeight: isActive ? '600' : '400',
                        fontSize: '0.78rem',
                        cursor: 'pointer',
                        transition: 'all 0.12s ease',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '0.9rem', flexShrink: 0 }}>{item.icon}</span>
                        {!isCollapsed && <span>{item.label}</span>}
                      </div>

                      {!isCollapsed && item.badge && (
                        <span
                          style={{
                            fontSize: '0.60rem',
                            fontWeight: '600',
                            padding: '1px 6px',
                            borderRadius: '10px',
                            background: item.badgeColor ? item.badgeColor : (isActive ? accent.primary : (isDark ? '#334155' : '#E2E8F0')),
                            color: item.badgeColor || isActive ? '#FFFFFF' : (isDark ? '#F8FAFC' : '#475569'),
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom User Profile ── */}
      <div
        style={{
          marginTop: '16px',
          paddingTop: '10px',
          borderTop: isDark ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid #F1F5F9',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          justifyContent: isCollapsed ? 'center' : 'flex-start',
        }}
      >
        <span
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            background: isDark ? '#1E293B' : '#F1F5F9',
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : '#CBD5E1'}`,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.95rem',
            flexShrink: 0,
          }}
        >
          {user.avatar}
        </span>
        {!isCollapsed && (
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontSize: '0.76rem', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user.name}
            </div>
            <div style={{ fontSize: '0.62rem', color: isDark ? '#94A3B8' : '#64748B', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user.role}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
