'use client';
import React from 'react';

/**
 * Standard 3-Section Card Component with Multi-Scheme Support
 */
export default function Card({
  title,
  subtitle,
  icon,
  headerAction,
  children,
  footer,
  theme = 'light',
  scheme = 'teal', // 'teal' | 'cobalt' | 'sage' | 'obsidian' | 'violet' | 'amber' | 'rose' | 'sapphire' | 'emerald' | 'coral' | 'indigo' | 'ruby' | 'steel' | 'mocha'
  variant = 'default',
  headerBg,
  cardStyle = 'flat', // 'glass' | 'flat' | 'elevated' | 'accent-strip' | 'neon-glow'
  radius = 'subtle', // 'sharp' (4px) | 'subtle' (8px) | 'curved' (16px) | 'pill' (24px)
  shadow = 'soft', // 'none' | 'soft' | 'floating' | 'glow'
  size = 'md', // 'sm' | 'md' | 'lg'
  topAccent = false,
  style = {},
  className = '',
  ...rest
}) {
  const isDark = theme === 'dark';

  const radiusMap = {
    sharp: '4px',
    subtle: '8px',
    curved: '16px',
    pill: '24px',
  };
  const resolvedRadius = radiusMap[radius] || radius || '8px';

  const shadowMap = {
    none: 'none',
    soft: isDark ? '0 4px 20px rgba(0,0,0,0.3)' : '0 2px 8px rgba(15, 23, 42, 0.05)',
    floating: isDark ? '0 16px 40px rgba(0,0,0,0.6)' : '0 14px 35px -5px rgba(15, 23, 42, 0.12), 0 2px 6px rgba(0,0,0,0.04)',
    glow: isDark ? '0 0 25px rgba(56, 189, 248, 0.25)' : '0 4px 25px rgba(15, 118, 110, 0.18)',
  };
  const resolvedShadow = shadowMap[shadow] || shadow || shadowMap.soft;

  const sizePadding = {
    sm: { header: '8px 12px', body: '10px 12px', footer: '8px 12px', fontSize: '0.78rem' },
    md: { header: '10px 14px', body: '12px 14px', footer: '10px 14px', fontSize: '0.82rem' },
    lg: { header: '13px 18px', body: '16px 18px', footer: '12px 18px', fontSize: '0.86rem' },
  }[size] || { header: '10px 14px', body: '12px 14px', footer: '10px 14px', fontSize: '0.82rem' };

  const schemeBgs = {
    teal:     'linear-gradient(135deg, #0f766e 0%, #0d9488 100%)',   // Corporate Teal (Enterprise Standard)
    cobalt:   'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',   // Midnight Cobalt
    sage:     'linear-gradient(135deg, #14532d 0%, #15803d 100%)',   // Nordic Sage / Forest
    obsidian: 'linear-gradient(135deg, #18181b 0%, #27272a 100%)',   // Titanium Obsidian
    violet:   'linear-gradient(135deg, #4c1d95 0%, #7c3aed 100%)',   // High-Tech Violet
    amber:    'linear-gradient(135deg, #92400e 0%, #d97706 100%)',   // Sunset Amber
    rose:     'linear-gradient(135deg, #9f1239 0%, #e11d48 100%)',   // Rose Corporate
    sapphire: 'linear-gradient(135deg, #0369a1 0%, #0284c7 100%)',   // Ocean Sapphire
    emerald:  'linear-gradient(135deg, #065f46 0%, #059669 100%)',   // Emerald Health
    coral:    'linear-gradient(135deg, #c2410c 0%, #ea580c 100%)',   // Coral Flame
    indigo:   'linear-gradient(135deg, #3730a3 0%, #4f46e5 100%)',   // Midnight Indigo
    ruby:     'linear-gradient(135deg, #881337 0%, #be123c 100%)',   // Ruby Crimson
    steel:    'linear-gradient(135deg, #1e293b 0%, #475569 100%)',   // Graphite Steel
    mocha:    'linear-gradient(135deg, #451a03 0%, #78350f 100%)',   // Mocha Latte
  };

  const headerThemes = {
    default: {
      bg: headerBg || (scheme ? schemeBgs[scheme] : schemeBgs.teal) || schemeBgs.teal,
      titleColor: '#ffffff',
      subtitleColor: 'rgba(255, 255, 255, 0.85)',
      iconBg: 'rgba(255, 255, 255, 0.2)',
      iconBorder: 'rgba(255, 255, 255, 0.3)',
      iconColor: '#ffffff',
      borderBottom: 'rgba(0, 0, 0, 0.15)'
    },
    danger: {
      bg: headerBg || 'linear-gradient(135deg, #9f1239 0%, #e11d48 100%)',
      titleColor: '#ffffff',
      subtitleColor: 'rgba(255, 255, 255, 0.85)',
      iconBg: 'rgba(255, 255, 255, 0.2)',
      iconBorder: 'rgba(255, 255, 255, 0.3)',
      iconColor: '#ffffff',
      borderBottom: 'rgba(0, 0, 0, 0.15)'
    },
    success: {
      bg: headerBg || 'linear-gradient(135deg, #065f46 0%, #059669 100%)',
      titleColor: '#ffffff',
      subtitleColor: 'rgba(255, 255, 255, 0.85)',
      iconBg: 'rgba(255, 255, 255, 0.2)',
      iconBorder: 'rgba(255, 255, 255, 0.3)',
      iconColor: '#ffffff',
      borderBottom: 'rgba(0, 0, 0, 0.15)'
    },
    warning: {
      bg: headerBg || 'linear-gradient(135deg, #92400e 0%, #d97706 100%)',
      titleColor: '#ffffff',
      subtitleColor: 'rgba(255, 255, 255, 0.85)',
      iconBg: 'rgba(255, 255, 255, 0.2)',
      iconBorder: 'rgba(255, 255, 255, 0.3)',
      iconColor: '#ffffff',
      borderBottom: 'rgba(0, 0, 0, 0.15)'
    },
    purple: {
      bg: headerBg || 'linear-gradient(135deg, #4c1d95 0%, #7c3aed 100%)',
      titleColor: '#ffffff',
      subtitleColor: 'rgba(255, 255, 255, 0.85)',
      iconBg: 'rgba(255, 255, 255, 0.2)',
      iconBorder: 'rgba(255, 255, 255, 0.3)',
      iconColor: '#ffffff',
      borderBottom: 'rgba(0, 0, 0, 0.15)'
    }
  };

  const currentHeader = headerThemes[variant] || headerThemes.default;

  // Background and border treatment based on cardStyle
  let cardBg = isDark ? '#1e293b' : '#ffffff';
  let cardBorder = isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid #e2e8f0';
  let cardBackdrop = 'none';

  if (cardStyle === 'glass') {
    cardBg = isDark ? 'rgba(30, 41, 59, 0.75)' : 'rgba(255, 255, 255, 0.82)';
    cardBackdrop = 'blur(16px) saturate(180%)';
    cardBorder = isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(255, 255, 255, 0.7)';
  } else if (cardStyle === 'neon-glow') {
    cardBg = isDark ? 'rgba(15, 23, 42, 0.95)' : '#ffffff';
    cardBorder = isDark ? '1px solid rgba(56, 189, 248, 0.4)' : '1px solid rgba(15, 118, 110, 0.35)';
  }

  return (
    <div
      className={`ems-card ${className}`}
      style={{
        background: cardBg,
        border: cardBorder,
        borderRadius: resolvedRadius,
        boxShadow: resolvedShadow,
        backdropFilter: cardBackdrop,
        WebkitBackdropFilter: cardBackdrop,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        fontFamily: 'inherit',
        fontSize: sizePadding.fontSize,
        color: isDark ? '#f8fafc' : '#0f172a',
        boxSizing: 'border-box',
        position: 'relative',
        ...style
      }}
      {...rest}
    >
      {/* Top Accent Strip */}
      {(topAccent || cardStyle === 'accent-strip') && (
        <div
          style={{
            height: '4px',
            background: typeof topAccent === 'string' ? topAccent : currentHeader.bg,
            width: '100%',
            flexShrink: 0,
          }}
        />
      )}
      {/* ── 1. BAHAGIAN HEADER DENGAN WARNA ── */}
      {(title || icon || headerAction) && (
        <div
          style={{
            padding: sizePadding.header,
            borderBottom: `1px solid ${currentHeader.borderBottom}`,
            background: currentHeader.bg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            flexShrink: 0,
            boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.2)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
            {icon && (
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '5px',
                  background: currentHeader.iconBg,
                  border: `1px solid ${currentHeader.iconBorder}`,
                  color: currentHeader.iconColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.95rem',
                  flexShrink: 0
                }}
              >
                {icon}
              </div>
            )}
            <div style={{ minWidth: 0 }}>
              {title && (
                <h3
                  style={{
                    margin: 0,
                    fontSize: size === 'sm' ? '0.8rem' : size === 'lg' ? '0.92rem' : '0.85rem',
                    fontWeight: '600',
                    color: currentHeader.titleColor,
                    letterSpacing: '-0.01em',
                    lineHeight: 1.25,
                  }}
                >
                  {title}
                </h3>
              )}
              {subtitle && (
                <p
                  style={{
                    margin: '1px 0 0 0',
                    fontSize: size === 'sm' ? '0.67rem' : '0.7rem',
                    color: currentHeader.subtitleColor,
                    lineHeight: 1.2,
                    fontWeight: '400'
                  }}
                >
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          {headerAction && <div>{headerAction}</div>}
        </div>
      )}

      {/* ── 2. BAHAGIAN ISI (BODY) ── */}
      <div
        style={{
          padding: sizePadding.body,
          flexGrow: 1,
          color: isDark ? '#cbd5e1' : '#334155',
          fontSize: sizePadding.fontSize,
          lineHeight: 1.55
        }}
      >
        {children}
      </div>

      {/* ── 3. BAHAGIAN FOOTER DENGAN BUTANG ── */}
      {footer && (
        <div
          style={{
            padding: sizePadding.footer,
            background: isDark ? 'rgba(15, 23, 42, 0.5)' : '#f8fafc',
            borderTop: isDark ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid #f1f5f9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: '8px',
            flexShrink: 0
          }}
        >
          {footer}
        </div>
      )}
    </div>
  );
}
