'use client';
import React from 'react';

/**
 * Compact Glassmorphic Button Component (Subtle Rounded Corners: 6px - 8px)
 * 
 * @param {Object} props
 * @param {'primary'|'danger'|'success'|'warning'|'purple'|'secondary'|'ghost'} [props.variant='primary']
 * @param {'sm'|'md'|'lg'} [props.size='md']
 * @param {'light'|'dark'} [props.theme='light']
 * @param {boolean} [props.isLoading=false]
 * @param {React.ReactNode} [props.icon]
 * @param {boolean} [props.disabled=false]
 * @param {React.ReactNode} props.children
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  theme = 'light',
  scheme = 'teal',
  radius = 'subtle', // 'sharp' (3px) | 'subtle' (7px) | 'curved' (14px) | 'pill' (9999px)
  shadow = 'soft', // 'none' | 'soft' | 'floating' | 'glow'
  fontFamily,
  fontWeight,
  isLoading = false,
  icon,
  disabled = false,
  onClick,
  type = 'button',
  style = {},
  className = '',
  ...rest
}) {
  const isDark = theme === 'dark';

  const radiusMap = {
    sharp: '3px',
    subtle: '7px',
    curved: '14px',
    pill: '9999px',
  };
  const resolvedRadius = radiusMap[radius] || radius || '7px';

  const shadowMap = {
    none: 'none',
    soft: isDark ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 6px rgba(15, 23, 42, 0.08)',
    floating: isDark ? '0 10px 25px rgba(0,0,0,0.5)' : '0 8px 20px -4px rgba(15, 23, 42, 0.16)',
    glow: isDark ? '0 0 20px rgba(56, 189, 248, 0.35)' : '0 4px 18px rgba(15, 118, 110, 0.25)',
  };
  const resolvedShadow = shadowMap[shadow] || shadow || shadowMap.soft;

  // Compact, non-bulky sizing
  const sizeStyles = {
    xs: { padding: '3px 8px', fontSize: '0.70rem', height: '24px', gap: '4px' },
    sm: { padding: '5px 12px', fontSize: '0.78rem', height: '30px', gap: '5px' },
    md: { padding: '7px 16px', fontSize: '0.84rem', height: '35px', gap: '6px' },
    lg: { padding: '9px 20px', fontSize: '0.90rem', height: '40px', gap: '8px' },
    xl: { padding: '11px 24px', fontSize: '0.96rem', height: '46px', gap: '10px' }
  }[size] || { padding: '7px 16px', fontSize: '0.84rem', height: '35px', gap: '6px' };

  const variantStyles = {
    primary: {
      bg: 'linear-gradient(180deg, #E6F7F2 0%, #CFF3EA 100%)',
      color: '#064E3B',
      border: '1px solid rgba(6,78,59,0.08)',
      shadow: '0 6px 18px -8px rgba(6,78,59,0.12)',
      hoverBg: 'linear-gradient(180deg, #DFFCF6 0%, #BFEDE0 100%)',
      hoverShadow: '0 8px 22px -10px rgba(6,78,59,0.14)'
    },
    danger: {
      bg: 'linear-gradient(180deg, #FFECEC 0%, #FFDADA 100%)',
      color: '#7C1D2A',
      border: '1px solid rgba(124,29,42,0.08)',
      shadow: '0 6px 18px -8px rgba(124,29,42,0.08)',
      hoverBg: 'linear-gradient(180deg, #FFEFEF 0%, #FFD6D6 100%)',
      hoverShadow: '0 8px 22px -10px rgba(124,29,42,0.1)'
    },
    success: {
      bg: 'linear-gradient(180deg, #F0FFF7 0%, #DFF7EE 100%)',
      color: '#07583B',
      border: '1px solid rgba(7,88,59,0.08)',
      shadow: '0 6px 18px -8px rgba(7,88,59,0.1)',
      hoverBg: 'linear-gradient(180deg, #E6FFF4 0%, #CFF7E7 100%)',
      hoverShadow: '0 8px 22px -10px rgba(7,88,59,0.12)'
    },
    warning: {
      bg: 'linear-gradient(180deg, #FFFAEB 0%, #FEF3C7 100%)',
      color: '#744210',
      border: '1px solid rgba(116,66,16,0.06)',
      shadow: '0 6px 18px -8px rgba(116,66,16,0.06)',
      hoverBg: 'linear-gradient(180deg, #FFFBF0 0%, #FFF1C9 100%)',
      hoverShadow: '0 8px 22px -10px rgba(116,66,16,0.08)'
    },
    purple: {
      bg: 'linear-gradient(180deg, #F7F2FF 0%, #EEE7FF 100%)',
      color: '#3B1760',
      border: '1px solid rgba(59,23,96,0.06)',
      shadow: '0 6px 18px -8px rgba(59,23,96,0.06)',
      hoverBg: 'linear-gradient(180deg, #FBF7FF 0%, #F2EAFE 100%)',
      hoverShadow: '0 8px 22px -10px rgba(59,23,96,0.08)'
    },
    secondary: {
      bg: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.9)',
      color: isDark ? '#e2e8f0' : '#334155',
      border: isDark ? '1px solid rgba(255, 255, 255, 0.14)' : '1px solid rgba(203, 213, 225, 0.9)',
      shadow: isDark ? '0 1px 3px rgba(0,0,0,0.2)' : '0 1px 2px rgba(0,0,0,0.04)',
      hoverBg: isDark ? 'rgba(255, 255, 255, 0.15)' : '#ffffff',
      hoverShadow: isDark ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 6px rgba(0,0,0,0.06)'
    },
    ghost: {
      bg: 'transparent',
      color: isDark ? '#94a3b8' : '#64748b',
      border: '1px solid transparent',
      shadow: 'none',
      hoverBg: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)',
      hoverShadow: 'none'
    }
  }[variant] || variantStyles.primary;

  const isDisabled = disabled || isLoading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      className={`ems-btn ${className}`}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        background: variantStyles.bg,
        color: variantStyles.color,
        border: variantStyles.border,
        borderRadius: resolvedRadius,
        boxShadow: shadow && shadow !== 'soft' ? resolvedShadow : variantStyles.shadow,
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        opacity: isDisabled ? 0.65 : 1,
        fontWeight: fontWeight || '600',
        letterSpacing: '0',
        fontFamily: fontFamily || 'inherit',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        transition: 'all 0.15s ease',
        userSelect: 'none',
        ...sizeStyles,
        ...style
      }}
      onMouseEnter={(e) => {
        if (!isDisabled) {
          e.currentTarget.style.background = variantStyles.hoverBg;
          e.currentTarget.style.boxShadow = variantStyles.hoverShadow;
          e.currentTarget.style.transform = 'translateY(-1px)';
        }
      }}
      onMouseLeave={(e) => {
        if (!isDisabled) {
          e.currentTarget.style.background = variantStyles.bg;
          e.currentTarget.style.boxShadow = variantStyles.shadow;
          e.currentTarget.style.transform = 'translateY(0)';
        }
      }}
      onMouseDown={(e) => {
        if (!isDisabled) {
          e.currentTarget.style.transform = 'translateY(1px) scale(0.98)';
        }
      }}
      onMouseUp={(e) => {
        if (!isDisabled) {
          e.currentTarget.style.transform = 'translateY(-1px)';
        }
      }}
      {...rest}
    >
      {isLoading && (
        <span
          style={{
            width: '12px',
            height: '12px',
            border: '2px solid rgba(255,255,255,0.3)',
            borderTopColor: '#ffffff',
            borderRadius: '50%',
            animation: 'emsBtnSpin 0.6s linear infinite'
          }}
        />
      )}
      {!isLoading && icon && <span style={{ display: 'inline-flex', alignItems: 'center', marginRight: '6px' }}>{icon}</span>}
      <span style={{ fontWeight: '500', letterSpacing: '0' }}>{children}</span>

      <style>{`
        @keyframes emsBtnSpin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </button>
  );
}
