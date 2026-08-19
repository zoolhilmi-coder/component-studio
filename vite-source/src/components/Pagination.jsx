'use client';
import React, { useState } from 'react';

// ─── 14 Curated Enterprise, Enterprise & Modern Color Schemes ────────────────
const SCHEMES = {
  teal: {
    primary: '#0F766E',
    hover: '#115E59',
    badgeBg: 'rgba(219, 244, 240, 0.7)',
    text: '#0F766E',
    border: 'rgba(173, 223, 216, 0.6)',
  },
  sapphire: {
    primary: '#0284C7',
    hover: '#0369A1',
    badgeBg: 'rgba(224, 242, 254, 0.7)',
    text: '#0284C7',
    border: 'rgba(186, 230, 253, 0.6)',
  },
  emerald: {
    primary: '#059669',
    hover: '#047857',
    badgeBg: 'rgba(209, 250, 229, 0.7)',
    text: '#059669',
    border: 'rgba(167, 243, 208, 0.6)',
  },
  cobalt: {
    primary: '#2563EB',
    hover: '#1D4ED8',
    badgeBg: 'rgba(219, 234, 254, 0.7)',
    text: '#1D4ED8',
    border: 'rgba(191, 219, 254, 0.6)',
  },
  indigo: {
    primary: '#4F46E5',
    hover: '#4338CA',
    badgeBg: 'rgba(224, 231, 255, 0.7)',
    text: '#4338CA',
    border: 'rgba(199, 210, 254, 0.6)',
  },
  steel: {
    primary: '#475569',
    hover: '#334155',
    badgeBg: 'rgba(241, 245, 249, 0.7)',
    text: '#334155',
    border: 'rgba(203, 213, 225, 0.6)',
  },
  sage: {
    primary: '#15803D',
    hover: '#166534',
    badgeBg: 'rgba(220, 252, 231, 0.7)',
    text: '#15803D',
    border: 'rgba(187, 247, 208, 0.6)',
  },
  violet: {
    primary: '#7C3AED',
    hover: '#6D28D9',
    badgeBg: 'rgba(237, 233, 254, 0.7)',
    text: '#6D28D9',
    border: 'rgba(221, 214, 254, 0.6)',
  },
  amber: {
    primary: '#D97706',
    hover: '#B45309',
    badgeBg: 'rgba(254, 243, 199, 0.7)',
    text: '#92400E',
    border: 'rgba(253, 230, 138, 0.6)',
  },
  coral: {
    primary: '#EA580C',
    hover: '#C2410C',
    badgeBg: 'rgba(255, 237, 213, 0.7)',
    text: '#C2410C',
    border: 'rgba(254, 215, 170, 0.6)',
  },
  mocha: {
    primary: '#78350F',
    hover: '#451A03',
    badgeBg: 'rgba(245, 235, 225, 0.7)',
    text: '#78350F',
    border: 'rgba(231, 215, 201, 0.6)',
  },
  rose: {
    primary: '#E11D48',
    hover: '#BE123C',
    badgeBg: 'rgba(255, 228, 230, 0.7)',
    text: '#BE123C',
    border: 'rgba(254, 205, 211, 0.6)',
  },
  ruby: {
    primary: '#BE123C',
    hover: '#9F1239',
    badgeBg: 'rgba(255, 228, 230, 0.7)',
    text: '#BE123C',
    border: 'rgba(254, 205, 211, 0.6)',
  },
  obsidian: {
    primary: '#38BDF8',
    hover: '#0EA5E9',
    badgeBg: 'rgba(56, 189, 248, 0.15)',
    text: '#38BDF8',
    border: 'rgba(56, 189, 248, 0.35)',
  },
};

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange = () => {},
  totalRecords = 0,
  pageSize = 10,
  onPageSizeChange,
  pageSizeOptions = [5, 10, 20, 50, 100],
  showPageSizeSelect = true,
  showRecordInfo = true,
  showFirstLast = true,
  showJumpTo = false,
  showNumbers = true,
  maxVisiblePages = 5,
  paginationStyle = 'pills', // 'pills' | 'minimal' | 'outlined' | 'glass' | 'segmented' | 'floating'
  scheme = 'teal',
  theme = 'light',
  size = 'md', // 'xs' | 'sm' | 'md' | 'lg'
  radius = 'subtle', // 'sharp' | 'subtle' | 'curved' | 'pill'
  shadow = 'soft', // 'none' | 'soft' | 'floating' | 'glow'
  fontFamily,
  fontWeight = '500',
  showingText = 'Showing',
  toText = 'to',
  ofText = 'of',
  recordsText = 'records',
  recordsPerPageText = 'per page',
  jumpToText = 'Go to',
  goText = 'Go',
  prevText = '← Prev',
  nextText = 'Next →',
  firstText = '« First',
  lastText = 'Last »',
  style = {},
  className = '',
}) {
  const [jumpPageInput, setJumpPageInput] = useState('');
  const isDark = theme === 'dark' || scheme === 'obsidian';
  const S = SCHEMES[scheme] || SCHEMES.teal;

  // Resolve sizes
  const sizeMap = {
    xs: { padding: '2px 6px', fontSize: '0.64rem', btnHeight: '24px', minWidth: '24px', gap: '3px' },
    sm: { padding: '3px 8px', fontSize: '0.70rem', btnHeight: '28px', minWidth: '28px', gap: '4px' },
    md: { padding: '5px 11px', fontSize: '0.76rem', btnHeight: '34px', minWidth: '34px', gap: '5px' },
    lg: { padding: '7px 14px', fontSize: '0.84rem', btnHeight: '40px', minWidth: '40px', gap: '6px' },
  };
  const sz = sizeMap[size] || sizeMap.md;

  // Resolve radius
  const radiusMap = {
    sharp: '2px',
    subtle: '6px',
    curved: '12px',
    pill: '9999px',
  };
  const resolvedRadius = radiusMap[radius] || '6px';

  // Resolve shadow
  const shadowMap = {
    none: 'none',
    soft: isDark ? '0 2px 8px rgba(0,0,0,0.3)' : '0 1px 3px rgba(0,0,0,0.06)',
    floating: isDark ? '0 10px 25px rgba(0,0,0,0.6)' : '0 8px 20px rgba(15,23,42,0.12)',
    glow: isDark ? `0 0 15px ${S.primary}66` : `0 0 12px ${S.primary}44`,
  };
  const resolvedShadow = shadowMap[shadow] || 'none';

  // Calculate visible page numbers
  const getPageNumbers = () => {
    if (totalPages <= maxVisiblePages) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const half = Math.floor(maxVisiblePages / 2);
    let start = Math.max(1, currentPage - half);
    let end = Math.min(totalPages, start + maxVisiblePages - 1);
    if (end - start + 1 < maxVisiblePages) {
      start = Math.max(1, end - maxVisiblePages + 1);
    }

    const pages = [];
    if (start > 1) {
      pages.push(1);
      if (start > 2) pages.push('...');
    }
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    if (end < totalPages) {
      if (end < totalPages - 1) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  };

  const handleJumpSubmit = (e) => {
    e.preventDefault();
    const p = parseInt(jumpPageInput, 10);
    if (!isNaN(p) && p >= 1 && p <= totalPages) {
      onPageChange(p);
      setJumpPageInput('');
    }
  };

  // Record Range Calculation
  const startRecord = totalRecords > 0 ? (currentPage - 1) * pageSize + 1 : 0;
  const endRecord = totalRecords > 0 ? Math.min(totalRecords, currentPage * pageSize) : 0;

  // Render individual page button based on style
  const renderPageButton = (pageNum, isPageActive) => {
    const isSegmented = paginationStyle === 'segmented';
    const isMinimal = paginationStyle === 'minimal';
    const isGlass = paginationStyle === 'glass';
    const isOutlined = paginationStyle === 'outlined';
    const isFloating = paginationStyle === 'floating';

    let btnBg = isDark ? '#1E293B' : '#FFFFFF';
    let btnColor = isDark ? '#F8FAFC' : '#334155';
    let btnBorder = isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid #CBD5E1';
    let btnShadowVal = 'none';

    if (isPageActive) {
      btnBg = S.primary;
      btnColor = '#FFFFFF';
      btnBorder = `1px solid ${S.primary}`;
      btnShadowVal = isDark ? `0 2px 10px ${S.primary}66` : `0 2px 8px ${S.primary}44`;
    } else if (isMinimal) {
      btnBg = 'transparent';
      btnBorder = 'none';
      btnColor = isDark ? '#94A3B8' : '#64748B';
    } else if (isGlass) {
      btnBg = isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.8)';
      btnBorder = isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(255,255,255,0.9)';
    } else if (isOutlined) {
      btnBg = 'transparent';
      btnBorder = isDark ? '1.5px solid #334155' : '1.5px solid #CBD5E1';
    } else if (isFloating) {
      btnShadowVal = resolvedShadow;
    }

    return (
      <button
        key={pageNum}
        type="button"
        onClick={() => onPageChange(pageNum)}
        style={{
          minWidth: sz.minWidth,
          height: sz.btnHeight,
          padding: isSegmented ? '0 10px' : sz.padding,
          borderRadius: isSegmented ? 0 : resolvedRadius,
          border: btnBorder,
          background: btnBg,
          color: btnColor,
          fontSize: sz.fontSize,
          fontWeight: isPageActive ? '700' : fontWeight,
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: fontFamily || 'inherit',
          boxShadow: btnShadowVal,
          transition: 'all 0.15s ease',
          userSelect: 'none',
        }}
      >
        {pageNum}
      </button>
    );
  };

  // Nav button helper (Prev, Next, First, Last)
  const renderNavButton = (label, targetPage, disabled) => {
    const isSegmented = paginationStyle === 'segmented';
    const isMinimal = paginationStyle === 'minimal';
    const isGlass = paginationStyle === 'glass';

    let btnBg = isDark ? '#1E293B' : '#FFFFFF';
    let btnColor = isDark ? '#F8FAFC' : '#334155';
    let btnBorder = isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid #CBD5E1';

    if (isMinimal) {
      btnBg = 'transparent';
      btnBorder = 'none';
      btnColor = isDark ? '#94A3B8' : '#64748B';
    } else if (isGlass) {
      btnBg = isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.8)';
      btnBorder = isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(255,255,255,0.9)';
    }

    return (
      <button
        type="button"
        disabled={disabled}
        onClick={() => onPageChange(targetPage)}
        style={{
          height: sz.btnHeight,
          padding: sz.padding,
          borderRadius: isSegmented ? 0 : resolvedRadius,
          border: btnBorder,
          background: btnBg,
          color: btnColor,
          fontSize: sz.fontSize,
          fontWeight: '600',
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.35 : 1,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: fontFamily || 'inherit',
          boxShadow: resolvedShadow !== 'none' && !isMinimal ? resolvedShadow : 'none',
          transition: 'all 0.15s ease',
          whiteSpace: 'nowrap',
          userSelect: 'none',
        }}
      >
        {label}
      </button>
    );
  };

  const isSegmented = paginationStyle === 'segmented';

  return (
    <div
      className={`ems-pagination ${className}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        padding: '10px 14px',
        background: isDark ? 'rgba(15, 23, 42, 0.6)' : (paginationStyle === 'glass' ? 'rgba(255,255,255,0.6)' : '#FFFFFF'),
        borderRadius: resolvedRadius,
        border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid #E2E8F0',
        boxShadow: resolvedShadow,
        fontFamily: fontFamily || 'inherit',
        color: isDark ? '#94A3B8' : '#64748B',
        fontSize: sz.fontSize,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {/* ── Left Side: Showing Records & Page Size Selector ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
        {showRecordInfo && totalRecords > 0 && (
          <div>
            {showingText} <strong style={{ color: isDark ? '#F8FAFC' : '#0F172A' }}>{startRecord}</strong> {toText}{' '}
            <strong style={{ color: isDark ? '#F8FAFC' : '#0F172A' }}>{endRecord}</strong> {ofText}{' '}
            <strong style={{ color: S.primary }}>{totalRecords}</strong> {recordsText}
          </div>
        )}

        {showPageSizeSelect && onPageSizeChange && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              style={{
                height: sz.btnHeight,
                padding: '0 6px',
                borderRadius: resolvedRadius,
                border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid #CBD5E1',
                background: isDark ? '#0B0F17' : '#FFFFFF',
                color: isDark ? '#F8FAFC' : '#0F172A',
                fontSize: sz.fontSize,
                fontWeight: '600',
                outline: 'none',
                cursor: 'pointer',
                fontFamily: fontFamily || 'inherit',
              }}
            >
              {pageSizeOptions.map(opt => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <span style={{ fontSize: sz.fontSize }}>{recordsPerPageText}</span>
          </div>
        )}
      </div>

      {/* ── Right Side: Navigation & Page Numbers ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: isSegmented ? 0 : sz.gap, flexWrap: 'wrap' }}>
        {/* Segmented Container Wrapper */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: isSegmented ? 0 : sz.gap,
            borderRadius: isSegmented ? resolvedRadius : 'none',
            overflow: isSegmented ? 'hidden' : 'visible',
            border: isSegmented ? (isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid #CBD5E1') : 'none',
          }}
        >
          {/* First Button */}
          {showFirstLast && renderNavButton(firstText, 1, currentPage === 1)}

          {/* Prev Button */}
          {renderNavButton(prevText, Math.max(1, currentPage - 1), currentPage === 1)}

          {/* Page Numbers */}
          {showNumbers && (
            <div style={{ display: 'flex', alignItems: 'center', gap: isSegmented ? 0 : sz.gap }}>
              {getPageNumbers().map((p, idx) => {
                if (p === '...') {
                  return (
                    <span
                      key={`ellipsis-${idx}`}
                      style={{
                        padding: '0 4px',
                        color: isDark ? '#64748B' : '#94A3B8',
                        fontWeight: '700',
                        fontSize: sz.fontSize,
                      }}
                    >
                      …
                    </span>
                  );
                }
                return renderPageButton(p, p === currentPage);
              })}
            </div>
          )}

          {!showNumbers && (
            <span style={{ padding: '0 8px', fontWeight: '700', color: isDark ? '#F8FAFC' : '#0F172A' }}>
              {currentPage} / {totalPages}
            </span>
          )}

          {/* Next Button */}
          {renderNavButton(nextText, Math.min(totalPages, currentPage + 1), currentPage === totalPages)}

          {/* Last Button */}
          {showFirstLast && renderNavButton(lastText, totalPages, currentPage === totalPages)}
        </div>

        {/* Jump To Page Input */}
        {showJumpTo && (
          <form onSubmit={handleJumpSubmit} style={{ display: 'flex', alignItems: 'center', gap: '4px', marginLeft: '6px' }}>
            <span style={{ fontSize: sz.fontSize }}>{jumpToText}:</span>
            <input
              type="number"
              min={1}
              max={totalPages}
              value={jumpPageInput}
              onChange={(e) => setJumpPageInput(e.target.value)}
              placeholder="#"
              style={{
                width: '42px',
                height: sz.btnHeight,
                padding: '0 4px',
                textAlign: 'center',
                borderRadius: resolvedRadius,
                border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid #CBD5E1',
                background: isDark ? '#0B0F17' : '#FFFFFF',
                color: isDark ? '#F8FAFC' : '#0F172A',
                fontSize: sz.fontSize,
                fontWeight: '600',
                outline: 'none',
              }}
            />
            <button
              type="submit"
              style={{
                height: sz.btnHeight,
                padding: '0 8px',
                borderRadius: resolvedRadius,
                border: `1px solid ${S.primary}`,
                background: S.primary,
                color: '#FFFFFF',
                fontSize: sz.fontSize,
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              {goText}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
