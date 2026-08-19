'use client';
import React, { useEffect, useCallback } from 'react';

/**
 * Precision Modal Component with Multi-Theme & Color Scheme Support
 */
export default function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  icon,
  size = 'md',
  children,
  footer,
  theme = 'light',
  scheme = 'teal', // 'teal' | 'cobalt' | 'sage' | 'obsidian' | 'violet' | 'amber' | 'rose' | 'sapphire' | 'emerald' | 'coral' | 'indigo' | 'ruby' | 'steel' | 'mocha'
  variant = 'default',
  headerBg,
  illustration = null, // optional decorative illustration name (e.g. 'arashiyama')
  modalStyle = 'glass', // 'glass' | 'elevated' | 'minimal' | 'sheet' | 'neon'
  zIndex = 99999,
  borderRadius,
  shadowStyle,
  topAccent = null, // boolean or custom color
  fontFamily,
  closeOnOverlayClick = true,
  closeOnEsc = true,
  showCloseButton = true,
  maxWidth,
  maxHeight = '88vh'
}) {
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape' && closeOnEsc && onClose) {
      onClose();
    }
  }, [closeOnEsc, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  const sizeWidths = {
    sm: '380px',
    md: '480px',
    lg: '680px',
    xl: '880px',
    full: '96vw'
  };

  const isDark = theme === 'dark';

  // Dynamic color schemes for the primary/default header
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

  const softSchemeStyles = {
    teal:     { bg: 'linear-gradient(135deg, #E6F7F2 0%, #EAF6FF 100%)', text: '#064E3B', border: 'rgba(6,78,59,0.08)' },
    cobalt:   { bg: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)', text: '#1E40AF', border: 'rgba(30,64,175,0.08)' },
    sage:     { bg: 'linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%)', text: '#166534', border: 'rgba(22,101,52,0.08)' },
    violet:   { bg: 'linear-gradient(135deg, #FAF5FF 0%, #EDE9FE 100%)', text: '#5B21B6', border: 'rgba(91,33,182,0.08)' },
    amber:    { bg: 'linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)', text: '#92400E', border: 'rgba(146,64,14,0.08)' },
    rose:     { bg: 'linear-gradient(135deg, #FFF1F2 0%, #FFE4E6 100%)', text: '#9F1239', border: 'rgba(159,18,57,0.08)' },
    obsidian: { bg: 'linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 100%)', text: '#0F172A', border: 'rgba(15,23,42,0.08)' },
    sapphire: { bg: 'linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 100%)', text: '#0369A1', border: 'rgba(3,105,161,0.08)' },
    emerald:  { bg: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)', text: '#065F46', border: 'rgba(6,95,70,0.08)' },
    coral:    { bg: 'linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 100%)', text: '#9A3412', border: 'rgba(154,52,18,0.08)' },
    indigo:   { bg: 'linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)', text: '#3730A3', border: 'rgba(55,48,163,0.08)' },
    ruby:     { bg: 'linear-gradient(135deg, #FFF1F2 0%, #FFE4E6 100%)', text: '#881337', border: 'rgba(136,19,55,0.08)' },
    steel:    { bg: 'linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 100%)', text: '#1E293B', border: 'rgba(30,41,59,0.08)' },
    mocha:    { bg: 'linear-gradient(135deg, #FDF8F3 0%, #F5EBE1 100%)', text: '#451A03', border: 'rgba(69,26,3,0.08)' },
  };

  const softVariantStyles = {
    danger:  { bg: 'linear-gradient(135deg, #FEF2F2 0%, #FEE2E2 100%)', text: '#991B1B', border: 'rgba(153,27,27,0.08)' },
    warning: { bg: 'linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)', text: '#92400E', border: 'rgba(146,64,14,0.08)' },
    success: { bg: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)', text: '#065F46', border: 'rgba(6,95,70,0.08)' },
    purple:  { bg: 'linear-gradient(135deg, #FAF5FF 0%, #EDE9FE 100%)', text: '#5B21B6', border: 'rgba(91,33,182,0.08)' },
  };

  const headerThemes = {
    default: {
      bg: headerBg || (scheme ? schemeBgs[scheme] : schemeBgs.teal) || schemeBgs.teal,
      titleColor: '#ffffff',
      subtitleColor: 'rgba(255, 255, 255, 0.85)',
      iconBg: 'rgba(255, 255, 255, 0.2)',
      iconBorder: 'rgba(255, 255, 255, 0.3)',
      iconColor: '#ffffff',
      closeBtnBg: 'rgba(255, 255, 255, 0.15)',
      closeBtnHover: 'rgba(255, 255, 255, 0.25)',
      closeBtnColor: '#ffffff',
      borderBottom: 'rgba(0, 0, 0, 0.15)'
    },
    danger: {
      bg: headerBg || 'linear-gradient(135deg, #9f1239 0%, #e11d48 100%)', // Rosewood Crimson
      titleColor: '#ffffff',
      subtitleColor: 'rgba(255, 255, 255, 0.85)',
      iconBg: 'rgba(255, 255, 255, 0.2)',
      iconBorder: 'rgba(255, 255, 255, 0.3)',
      iconColor: '#ffffff',
      closeBtnBg: 'rgba(255, 255, 255, 0.15)',
      closeBtnHover: 'rgba(255, 255, 255, 0.25)',
      closeBtnColor: '#ffffff',
      borderBottom: 'rgba(0, 0, 0, 0.15)'
    },
    success: {
      bg: headerBg || 'linear-gradient(135deg, #065f46 0%, #059669 100%)', // Corporate Mint
      titleColor: '#ffffff',
      subtitleColor: 'rgba(255, 255, 255, 0.85)',
      iconBg: 'rgba(255, 255, 255, 0.2)',
      iconBorder: 'rgba(255, 255, 255, 0.3)',
      iconColor: '#ffffff',
      closeBtnBg: 'rgba(255, 255, 255, 0.15)',
      closeBtnHover: 'rgba(255, 255, 255, 0.25)',
      closeBtnColor: '#ffffff',
      borderBottom: 'rgba(0, 0, 0, 0.15)'
    },
    warning: {
      bg: headerBg || 'linear-gradient(135deg, #92400e 0%, #d97706 100%)', // Warm Amber
      titleColor: '#ffffff',
      subtitleColor: 'rgba(255, 255, 255, 0.85)',
      iconBg: 'rgba(255, 255, 255, 0.2)',
      iconBorder: 'rgba(255, 255, 255, 0.3)',
      iconColor: '#ffffff',
      closeBtnBg: 'rgba(255, 255, 255, 0.15)',
      closeBtnHover: 'rgba(255, 255, 255, 0.25)',
      closeBtnColor: '#ffffff',
      borderBottom: 'rgba(0, 0, 0, 0.15)'
    },
    purple: {
      bg: headerBg || 'linear-gradient(135deg, #4c1d95 0%, #7c3aed 100%)',
      titleColor: '#ffffff',
      subtitleColor: 'rgba(255, 255, 255, 0.85)',
      iconBg: 'rgba(255, 255, 255, 0.2)',
      iconBorder: 'rgba(255, 255, 255, 0.3)',
      iconColor: '#ffffff',
      closeBtnBg: 'rgba(255, 255, 255, 0.15)',
      closeBtnHover: 'rgba(255, 255, 255, 0.25)',
      closeBtnColor: '#ffffff',
      borderBottom: 'rgba(0, 0, 0, 0.15)'
    }
  };

  let currentHeader = headerThemes[variant] || headerThemes.default;

  // When using light theme and no custom headerBg is passed, apply appropriate soft pastel styling
  if (theme === 'light' && !headerBg) {
    const soft = (variant !== 'default' && softVariantStyles[variant])
      ? softVariantStyles[variant]
      : (softSchemeStyles[scheme] || softSchemeStyles.teal);

    currentHeader = {
      ...currentHeader,
      bg: soft.bg,
      titleColor: soft.text,
      subtitleColor: soft.text,
      iconBg: 'rgba(255, 255, 255, 0.85)',
      iconBorder: soft.border,
      iconColor: soft.text,
      closeBtnBg: 'rgba(255, 255, 255, 0.85)',
      closeBtnHover: 'rgba(255, 255, 255, 1)',
      closeBtnColor: soft.text,
      borderBottom: soft.border
    };
  }

  // ── 5 Modal Styles Configurations
  const styleConfigs = {
    glass: {
      radius: borderRadius || '18px',
      bg: isDark ? 'rgba(30, 41, 59, 0.75)' : 'rgba(255, 255, 255, 0.88)',
      backdrop: 'blur(16px) saturate(180%)',
      border: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(255, 255, 255, 0.65)',
      shadow: shadowStyle || (isDark ? '0 25px 50px -12px rgba(0, 0, 0, 0.5)' : '0 20px 40px -10px rgba(15, 23, 42, 0.12), 0 0 0 1px rgba(255, 255, 255, 0.4) inset'),
    },
    elevated: {
      radius: borderRadius || '22px',
      bg: isDark ? '#1E293B' : '#FFFFFF',
      backdrop: 'none',
      border: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.06)',
      shadow: shadowStyle || (isDark ? '0 30px 70px rgba(0, 0, 0, 0.7)' : '0 25px 60px -10px rgba(15, 23, 42, 0.22), 0 0 1px rgba(0,0,0,0.1)'),
    },
    minimal: {
      radius: borderRadius || '6px',
      bg: isDark ? '#0F172A' : '#FFFFFF',
      backdrop: 'none',
      border: isDark ? '1px solid #334155' : '1px solid #CBD5E1',
      shadow: shadowStyle || (isDark ? '0 10px 25px rgba(0, 0, 0, 0.4)' : '0 4px 16px rgba(15, 23, 42, 0.08)'),
    },
    sheet: {
      radius: borderRadius || '20px',
      bg: isDark ? '#131B2A' : '#FFFFFF',
      backdrop: 'blur(20px)',
      border: isDark ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid #E2E8F0',
      shadow: shadowStyle || (isDark ? '0 25px 50px rgba(0, 0, 0, 0.6)' : '0 20px 45px rgba(15, 23, 42, 0.14)'),
    },
    neon: {
      radius: borderRadius || '16px',
      bg: 'rgba(11, 15, 23, 0.95)',
      backdrop: 'blur(20px)',
      border: '1px solid rgba(56, 189, 248, 0.45)',
      shadow: shadowStyle || '0 0 35px rgba(56, 189, 248, 0.3), 0 25px 50px rgba(0, 0, 0, 0.85)',
    }
  };

  const currentModalStyle = styleConfigs[modalStyle] || styleConfigs.glass;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget && closeOnOverlayClick && onClose) {
          onClose();
        }
      }}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: isDark ? 'rgba(2, 6, 23, 0.75)' : 'rgba(241, 245, 249, 0.45)',
        backdropFilter: 'blur(12px) saturate(190%)',
        WebkitBackdropFilter: 'blur(12px) saturate(190%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: zIndex || 99999,
        padding: '20px',
        animation: 'emsGlassBackdrop 0.3s ease-out'
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: maxWidth || sizeWidths[size] || sizeWidths.md,
          maxHeight: maxHeight,
          borderRadius: currentModalStyle.radius,
          background: currentModalStyle.bg,
          backdropFilter: currentModalStyle.backdrop,
          WebkitBackdropFilter: currentModalStyle.backdrop,
          border: currentModalStyle.border,
          boxShadow: currentModalStyle.shadow,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'emsGlassScale 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          fontFamily: fontFamily || 'inherit',
          color: (isDark || modalStyle === 'neon') ? '#f8fafc' : '#0f172a'
        }}
      >
        {/* Top Accent Strip if sheet style or topAccent enabled */}
        {(topAccent || modalStyle === 'sheet') && (
          <div
            style={{
              height: '5px',
              background: typeof topAccent === 'string' ? topAccent : (schemeBgs[scheme] || schemeBgs.teal),
              width: '100%',
              flexShrink: 0,
            }}
          />
        )}
        {/* ── 1. BAHAGIAN HEADER DENGAN WARNA ── */}
        {(title || showCloseButton) && (
          <div
            style={{
              padding: '18px 24px',
              borderBottom: `1px solid ${currentHeader.borderBottom}`,
              background: currentHeader.bg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              flexShrink: 0,
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.15)'
            }}
          >
            {/* Decorative illustration overlay (non-interactive) */}
            {illustration === 'arashiyama' && (
              <div style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 'auto', height: '64px', pointerEvents: 'none', overflow: 'hidden' }} aria-hidden>
                <svg viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ width: '100%', height: '100%', opacity: 0.08, mixBlendMode: 'screen' }}>
                  {/* gentle pastel hills (light, cool tones) */}
                  <path d="M0,60 C150,20 350,20 600,60 C850,100 1050,80 1200,60 L1200,120 L0,120 Z" fill="#E6F7F2" />
                  {/* bamboo silhouettes (soft greens) */}
                  <g transform="translate(40,6) scale(0.7)">
                    <rect x="40" y="4" width="6" height="80" rx="3" fill="#CFEAD3" />
                    <rect x="46" y="14" width="28" height="6" rx="3" fill="#B8E6C7" transform="rotate(-20 60 20)" />
                    <rect x="38" y="28" width="28" height="6" rx="3" fill="#B8E6C7" transform="rotate(18 52 34)" />
                  </g>
                  <g transform="translate(1020,2) scale(0.8)">
                    <rect x="40" y="4" width="6" height="80" rx="3" fill="#CFEAD3" />
                    <rect x="12" y="18" width="28" height="6" rx="3" fill="#B8E6C7" transform="rotate(14 26 21)" />
                    <rect x="34" y="30" width="28" height="6" rx="3" fill="#B8E6C7" transform="rotate(-16 48 34)" />
                  </g>
                  {/* gentle river (cool blue) */}
                  <path d="M200 90 C320 78 460 82 600 92 C740 102 880 96 1000 88" stroke="#7FB7DA" strokeWidth="5" fill="none" strokeLinecap="round" />
                  {/* small soft duck silhouette */}
                  <g transform="translate(460,70) scale(0.45)">
                    <ellipse cx="70" cy="40" rx="18" ry="9" fill="#FFECC0" />
                    <circle cx="86" cy="34" r="2" fill="#0f172a" opacity="0.9" />
                    <path d="M58 38 Q64 30 74 34" stroke="#C49A6C" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.9" />
                  </g>
                </svg>
              </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
              {icon && (
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    background: currentHeader.iconBg,
                    border: `1px solid ${currentHeader.iconBorder}`,
                    color: currentHeader.iconColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.2rem',
                    flexShrink: 0,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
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
                      fontSize: '0.92rem',
                      fontWeight: '600',
                      color: currentHeader.titleColor,
                      letterSpacing: '-0.01em',
                      lineHeight: 1.25
                    }}
                  >
                    {title}
                  </h3>
                )}
                {subtitle && (
                  <p
                    style={{
                      margin: '2px 0 0 0',
                      fontSize: '0.74rem',
                      color: currentHeader.subtitleColor,
                      lineHeight: 1.3,
                      opacity: 0.85,
                      fontWeight: '400'
                    }}
                  >
                    {subtitle}
                  </p>
                )}
              </div>
            </div>

            {showCloseButton && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup"
                style={{
                  background: currentHeader.closeBtnBg,
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  width: '28px',
                  height: '28px',
                  borderRadius: '7px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: currentHeader.closeBtnColor,
                  cursor: 'pointer',
                  transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                  flexShrink: 0
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = currentHeader.closeBtnHover;
                  e.currentTarget.style.transform = 'rotate(90deg) scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = currentHeader.closeBtnBg;
                  e.currentTarget.style.transform = 'rotate(0deg) scale(1)';
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
          </div>
        )}

        {/* ── 2. BAHAGIAN ISI (BODY) ── */}
        <div
          style={{
            padding: '18px 20px',
            overflowY: 'auto',
            flexGrow: 1,
            color: isDark ? '#cbd5e1' : '#334155',
            fontSize: '0.84rem',
            lineHeight: 1.55
          }}
        >
          {children}
        </div>

        {/* ── 3. BAHAGIAN FOOTER (TERMASUK BUTANG) ── */}
        {footer && (
          <div
            style={{
              padding: '12px 20px',
              borderTop: isDark ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid rgba(0, 0, 0, 0.05)',
              background: isDark ? 'rgba(15, 23, 42, 0.3)' : 'rgba(248, 250, 252, 0.5)',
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

      <style>{`
        @keyframes emsGlassBackdrop {
          from { opacity: 0; backdrop-filter: blur(0px); }
          to { opacity: 1; backdrop-filter: blur(12px); }
        }
        @keyframes emsGlassScale {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}
