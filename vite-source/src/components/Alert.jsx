'use client';
import React, { useState, useEffect, useRef } from 'react';

// ─── CSS Keyframes injected once globally ─────────────────────────────────────
const ANIMATION_CSS = `
@keyframes alert-fade-in {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes alert-slide-down {
  from { opacity: 0; transform: translateY(-18px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes alert-slide-up {
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes alert-slide-left {
  from { opacity: 0; transform: translateX(32px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes alert-slide-right {
  from { opacity: 0; transform: translateX(-32px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes alert-bounce-in {
  0%   { opacity: 0; transform: scale(0.72); }
  60%  { opacity: 1; transform: scale(1.06); }
  80%  { transform: scale(0.97); }
  100% { transform: scale(1); }
}
@keyframes alert-zoom-in {
  from { opacity: 0; transform: scale(0.85); }
  to   { opacity: 1; transform: scale(1); }
}
@keyframes alert-flip-in {
  from { opacity: 0; transform: perspective(400px) rotateX(-30deg); }
  to   { opacity: 1; transform: perspective(400px) rotateX(0deg); }
}
@keyframes alert-shake {
  0%, 100% { transform: translateX(0); }
  15%  { transform: translateX(-8px); }
  30%  { transform: translateX(7px); }
  45%  { transform: translateX(-5px); }
  60%  { transform: translateX(4px); }
  75%  { transform: translateX(-2px); }
  90%  { transform: translateX(1px); }
}
@keyframes alert-pulse-glow {
  0%   { box-shadow: 0 0 0 0 rgba(56, 189, 248, 0.45); }
  70%  { box-shadow: 0 0 0 10px rgba(56, 189, 248, 0); }
  100% { box-shadow: 0 0 0 0 rgba(56, 189, 248, 0); }
}
@keyframes alert-fade-out {
  from { opacity: 1; transform: scale(1); }
  to   { opacity: 0; transform: scale(0.92); }
}
`;

function injectAlertCss() {
  if (typeof document === 'undefined') return;
  if (document.getElementById('ems-alert-anim-css')) return;
  const style = document.createElement('style');
  style.id = 'ems-alert-anim-css';
  style.textContent = ANIMATION_CSS;
  document.head.appendChild(style);
}

const ANIMATION_MAP = {
  none:        { css: 'none', duration: '0ms' },
  'fade':      { css: 'alert-fade-in',    duration: '320ms' },
  'slide-down':{ css: 'alert-slide-down', duration: '360ms' },
  'slide-up':  { css: 'alert-slide-up',   duration: '360ms' },
  'slide-left':{ css: 'alert-slide-left', duration: '350ms' },
  'slide-right':{ css: 'alert-slide-right',duration: '350ms' },
  'bounce':    { css: 'alert-bounce-in',  duration: '520ms' },
  'zoom':      { css: 'alert-zoom-in',    duration: '300ms' },
  'flip':      { css: 'alert-flip-in',    duration: '480ms' },
  'shake':     { css: 'alert-shake',      duration: '600ms' },
  'pulse-glow':{ css: 'alert-pulse-glow', duration: '900ms' },
};

/**
 * Modern Clean Alert, Notification Banner & Toast Component
 * with entrance animations and dismissible exit animation.
 */
export default function Alert({
  variant = 'info', // 'info' | 'success' | 'warning' | 'danger' | 'primary'
  title,
  children,
  icon,
  dismissible = false,
  onDismiss,
  size = 'md', // 'xs' (toast) | 'sm' | 'md' | 'lg'
  alertStyle = 'soft', // 'soft' | 'toast' | 'banner' | 'glass' | 'solid' | 'neon'
  theme = 'light',
  scheme = 'teal',
  radius = 'subtle', // 'sharp' | 'subtle' | 'curved' | 'pill'
  shadow = 'soft', // 'none' | 'soft' | 'floating' | 'glow'
  animation = 'fade', // 'none' | 'fade' | 'slide-down' | 'slide-up' | 'slide-left' | 'slide-right' | 'bounce' | 'zoom' | 'flip' | 'shake' | 'pulse-glow'
  animationEasing = 'cubic-bezier(0.34, 1.56, 0.64, 1)', // easing for spring-like animations
  fontFamily,
  className = '',
  style = {},
}) {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const isDark = theme === 'dark' || scheme === 'obsidian';

  useEffect(() => { injectAlertCss(); }, []);

  // Size mapping (supporting compact toast sizing to full banners)
  const sizeMap = {
    xs: { padding: '6px 12px', fontSize: '0.70rem', titleSize: '0.72rem', iconSize: '0.78rem', iconBox: '18px', gap: '8px' },
    sm: { padding: '8px 14px', fontSize: '0.74rem', titleSize: '0.78rem', iconSize: '0.84rem', iconBox: '20px', gap: '10px' },
    md: { padding: '11px 16px', fontSize: '0.78rem', titleSize: '0.82rem', iconSize: '0.90rem', iconBox: '24px', gap: '12px' },
    lg: { padding: '16px 20px', fontSize: '0.86rem', titleSize: '0.92rem', iconSize: '1.05rem', iconBox: '28px', gap: '14px' },
  };
  const sz = sizeMap[size] || sizeMap.md;

  const isToast = alertStyle === 'toast' || size === 'xs';
  const isBanner = alertStyle === 'banner';
  const isGlass = alertStyle === 'glass';
  const isSolid = alertStyle === 'solid';
  const isNeon = alertStyle === 'neon';

  const radiusMap = {
    sharp: '3px',
    subtle: '8px',
    curved: '14px',
    pill: '9999px',
  };
  const resolvedRadius = isToast && radius === 'subtle' ? '9999px' : (radiusMap[radius] || radius || '8px');

  const shadowMap = {
    none: 'none',
    soft: isDark ? '0 2px 10px rgba(0,0,0,0.25)' : '0 2px 8px rgba(0,0,0,0.04)',
    floating: isDark ? '0 12px 30px rgba(0,0,0,0.55)' : '0 8px 24px rgba(15, 23, 42, 0.12)',
    glow: isDark ? '0 0 20px rgba(56, 189, 248, 0.35)' : '0 4px 18px rgba(15, 118, 110, 0.2)',
  };
  const resolvedShadow = isToast && shadow === 'soft' ? shadowMap.floating : (shadowMap[shadow] || shadowMap.soft);

  if (!visible) return null;

  const variantConfigs = {
    info: {
      bg: isDark ? 'rgba(30, 58, 138, 0.25)' : 'rgba(239, 246, 255, 0.95)',
      solidBg: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
      border: isDark ? 'rgba(59, 130, 246, 0.35)' : 'rgba(191, 219, 254, 0.85)',
      text: isDark ? '#93C5FD' : '#1E40AF',
      subText: isDark ? '#BFDBFE' : '#1E3A8A',
      accentColor: '#3B82F6',
      defaultIcon: 'ℹ️',
    },
    success: {
      bg: isDark ? 'rgba(6, 78, 59, 0.25)' : 'rgba(236, 253, 245, 0.95)',
      solidBg: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
      border: isDark ? 'rgba(16, 185, 129, 0.35)' : 'rgba(167, 243, 208, 0.85)',
      text: isDark ? '#6EE7B7' : '#065F46',
      subText: isDark ? '#A7F3D0' : '#047857',
      accentColor: '#10B981',
      defaultIcon: '✓',
    },
    warning: {
      bg: isDark ? 'rgba(120, 53, 15, 0.25)' : 'rgba(255, 251, 235, 0.95)',
      solidBg: 'linear-gradient(135deg, #D97706 0%, #B45309 100%)',
      border: isDark ? 'rgba(245, 158, 11, 0.35)' : 'rgba(253, 230, 138, 0.85)',
      text: isDark ? '#FCD34D' : '#92400E',
      subText: isDark ? '#FDE68A' : '#B45309',
      accentColor: '#F59E0B',
      defaultIcon: '⚠️',
    },
    danger: {
      bg: isDark ? 'rgba(159, 18, 57, 0.25)' : 'rgba(255, 241, 242, 0.95)',
      solidBg: 'linear-gradient(135deg, #E11D48 0%, #BE123C 100%)',
      border: isDark ? 'rgba(244, 63, 94, 0.35)' : 'rgba(254, 205, 211, 0.85)',
      text: isDark ? '#FDA4AF' : '#9F1239',
      subText: isDark ? '#FECDD3' : '#BE123C',
      accentColor: '#EF4444',
      defaultIcon: '✕',
    },
    primary: {
      bg: isDark ? 'rgba(15, 118, 110, 0.25)' : 'rgba(230, 247, 242, 0.95)',
      solidBg: 'linear-gradient(135deg, #0F766E 0%, #0D9488 100%)',
      border: isDark ? 'rgba(20, 184, 166, 0.35)' : 'rgba(173, 223, 216, 0.85)',
      text: isDark ? '#7DD3C6' : '#0F766E',
      subText: isDark ? '#A7F3D0' : '#064E3B',
      accentColor: '#0F766E',
      defaultIcon: '✨',
    }
  };

  const current = variantConfigs[variant] || variantConfigs.info;

  // Background and color resolution
  let resolvedBg = current.bg;
  let resolvedBorder = `1px solid ${current.border}`;
  let resolvedTextColor = current.subText;
  let resolvedTitleColor = current.text;

  if (isSolid) {
    resolvedBg = current.solidBg;
    resolvedBorder = 'none';
    resolvedTextColor = 'rgba(255, 255, 255, 0.9)';
    resolvedTitleColor = '#FFFFFF';
  } else if (isGlass) {
    resolvedBg = isDark ? 'rgba(30, 41, 59, 0.75)' : 'rgba(255, 255, 255, 0.85)';
    resolvedBorder = isDark ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid rgba(255, 255, 255, 0.9)';
  } else if (isNeon) {
    resolvedBg = '#0B0F17';
    resolvedBorder = `1.5px solid ${current.accentColor}`;
    resolvedTextColor = '#F8FAFC';
    resolvedTitleColor = current.accentColor;
  }

  const animKey = animation || 'none';
  const animDef = ANIMATION_MAP[animKey] || ANIMATION_MAP.none;
  const easing = (animKey === 'bounce' || animKey === 'shake') ? 'linear' : (animationEasing || 'ease-out');

  const entranceAnimation = animDef.css !== 'none'
    ? `${animDef.css} ${animDef.duration} ${easing} both`
    : 'none';

  const handleClose = () => {
    setExiting(true);
    setTimeout(() => {
      setVisible(false);
      if (onDismiss) onDismiss();
    }, 260);
  };

  return (
    <div
      className={`ems-alert ${className}`}
      style={{
        background: resolvedBg,
        border: resolvedBorder,
        borderLeft: isBanner ? `5px solid ${current.accentColor}` : resolvedBorder,
        borderRadius: resolvedRadius,
        padding: sz.padding,
        display: 'flex',
        alignItems: isToast && !children ? 'center' : 'flex-start',
        gap: sz.gap,
        fontSize: sz.fontSize,
        color: resolvedTextColor,
        boxShadow: resolvedShadow,
        fontFamily: fontFamily || 'inherit',
        lineHeight: 1.45,
        backdropFilter: isGlass ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: isGlass ? 'blur(16px)' : 'none',
        boxSizing: 'border-box',
        transition: exiting ? 'opacity 0.24s ease, transform 0.24s ease' : 'box-shadow 0.2s ease',
        opacity: exiting ? 0 : 1,
        transform: exiting ? 'scale(0.93)' : 'scale(1)',
        animation: exiting ? 'none' : entranceAnimation,
        ...style,
      }}
    >
      {/* Alert / Toast Icon */}
      <span
        style={{
          width: sz.iconBox,
          height: sz.iconBox,
          borderRadius: '50%',
          background: isSolid
            ? 'rgba(255,255,255,0.2)'
            : isDark
            ? 'rgba(255,255,255,0.08)'
            : 'rgba(255,255,255,0.85)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: sz.iconSize,
          color: isSolid ? '#FFFFFF' : current.accentColor,
          flexShrink: 0,
          border: isSolid ? 'none' : `1px solid ${current.accentColor}33`,
          marginTop: isToast && !children ? 0 : '1px',
        }}
      >
        {icon || current.defaultIcon}
      </span>

      {/* Content Container */}
      <div
        style={{
          flex: 1,
          minWidth: 0,
          display: isToast && title && children ? 'flex' : 'block',
          alignItems: 'center',
          gap: '8px',
          flexWrap: 'wrap',
        }}
      >
        {title && (
          <div
            style={{
              fontWeight: '700',
              color: resolvedTitleColor,
              fontSize: sz.titleSize,
              marginBottom: children && !isToast ? '2px' : 0,
              whiteSpace: isToast ? 'nowrap' : 'normal',
            }}
          >
            {title}
          </div>
        )}
        {children && (
          <div
            style={{
              color: resolvedTextColor,
              fontSize: sz.fontSize,
              fontWeight: isToast ? '500' : 'normal',
            }}
          >
            {children}
          </div>
        )}
      </div>

      {/* Dismiss Button */}
      {dismissible && (
        <button
          type="button"
          onClick={handleClose}
          aria-label="Dismiss Alert"
          style={{
            background: isSolid ? 'rgba(255,255,255,0.2)' : 'transparent',
            border: 'none',
            color: isSolid ? '#FFFFFF' : resolvedTitleColor,
            fontSize: sz.fontSize,
            fontWeight: '700',
            cursor: 'pointer',
            padding: '2px 6px',
            borderRadius: '4px',
            opacity: isSolid ? 0.9 : 0.75,
            transition: 'opacity 0.15s ease',
            lineHeight: 1,
            flexShrink: 0,
            alignSelf: isToast ? 'center' : 'flex-start',
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
}

// Export animation options for use in customizers
export const ALERT_ANIMATIONS = [
  { id: 'none',        label: '🚫 None',         desc: 'No animation' },
  { id: 'fade',        label: '🌫️ Fade In',       desc: 'Smooth opacity fade' },
  { id: 'slide-down',  label: '⬇️ Slide Down',    desc: 'Drops in from above' },
  { id: 'slide-up',    label: '⬆️ Slide Up',      desc: 'Rises from below' },
  { id: 'slide-left',  label: '◀️ Slide Left',    desc: 'Enters from right' },
  { id: 'slide-right', label: '▶️ Slide Right',   desc: 'Enters from left' },
  { id: 'bounce',      label: '🎾 Bounce',         desc: 'Spring overshoot bounce' },
  { id: 'zoom',        label: '🔍 Zoom In',        desc: 'Scale zoom from center' },
  { id: 'flip',        label: '🔄 3D Flip',        desc: 'Perspective 3D flip' },
  { id: 'shake',       label: '📳 Shake',          desc: 'Attention-grabbing shake' },
  { id: 'pulse-glow',  label: '💫 Pulse Glow',     desc: 'Glowing ring pulse' },
];
