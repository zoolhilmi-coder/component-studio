'use client';
import React, { useState } from 'react';

export function formatTextStyle(val, styleType = 'solid', accent = {}, isDark = false) {
  if (val === undefined || val === null) return '';
  const textStr = String(val);

  switch (styleType) {
    case 'solid': // 1. Solid Bold 700
      return <span style={{ fontWeight: 700, color: isDark ? '#F8FAFC' : '#0F172A' }}>{textStr}</span>;
    case 'semibold': // 2. Semi-Bold Modern 600
      return <span style={{ fontWeight: 600, color: isDark ? '#E2E8F0' : '#1E293B', letterSpacing: '0.01em' }}>{textStr}</span>;
    case 'extrabold': // 3. Ultra Heavy 800
      return <span style={{ fontWeight: 800, color: isDark ? '#FFFFFF' : '#020617', letterSpacing: '-0.01em' }}>{textStr}</span>;
    case 'gradient': // 4. Lush Gradient Bold
      return (
        <span
          style={{
            fontWeight: 800,
            background: accent?.vibrant || 'linear-gradient(135deg, #0F766E 0%, #0D9488 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            display: 'inline-block',
          }}
        >
          {textStr}
        </span>
      );
    case 'highlight': // 5. Pastel Marker Pen Highlight
      return (
        <span
          style={{
            fontWeight: 700,
            background: isDark ? `${accent?.primary || '#0F766E'}35` : (accent?.bgLight || '#E6F7F2'),
            color: isDark ? '#F8FAFC' : (accent?.text || '#064E3B'),
            padding: '1px 6px',
            borderRadius: '4px',
            boxShadow: `0 0 0 1px ${accent?.border || '#7DD3C6'}66`,
          }}
        >
          {textStr}
        </span>
      );
    case 'neon': // 6. Cyber Neon Glow
      return (
        <span
          style={{
            fontWeight: 700,
            color: accent?.primary || '#14B8A6',
            textShadow: isDark ? `0 0 10px ${accent?.primary || '#14B8A6'}88, 0 0 20px ${accent?.primary || '#14B8A6'}44` : `0 0 5px ${accent?.primary || '#14B8A6'}66`,
            letterSpacing: '0.03em',
          }}
        >
          {textStr}
        </span>
      );
    case 'wavy': // 7. Wavy Underline Accent
      return (
        <span
          style={{
            fontWeight: 700,
            color: isDark ? '#F8FAFC' : '#0F172A',
            textDecoration: `underline wavy ${accent?.primary || '#0F766E'} 2px`,
            textUnderlineOffset: '3px',
          }}
        >
          {textStr}
        </span>
      );
    case 'underline': // 8. Solid Underline Accent
      return (
        <span
          style={{
            fontWeight: 700,
            color: isDark ? '#F8FAFC' : '#0F172A',
            borderBottom: `2.5px solid ${accent?.primary || '#0F766E'}`,
            paddingBottom: '1px',
            display: 'inline-block',
          }}
        >
          {textStr}
        </span>
      );
    case 'pill': // 9. Pill Capsule Filled
      return (
        <span
          style={{
            fontWeight: 700,
            background: isDark ? `${accent?.primary || '#0F766E'}28` : (accent?.bgLight || '#E6F7F2'),
            color: accent?.primary || '#0F766E',
            padding: '2px 8px',
            borderRadius: '20px',
            border: `1px solid ${accent?.border || '#7DD3C6'}88`,
            fontSize: '0.92em',
            display: 'inline-block',
          }}
        >
          {textStr}
        </span>
      );
    case 'chip': // 10. Monospace Framed Chip
      return (
        <span
          style={{
            fontFamily: 'ui-monospace, monospace',
            fontWeight: 700,
            background: isDark ? 'rgba(255,255,255,0.06)' : '#F1F5F9',
            color: isDark ? '#F8FAFC' : '#1E293B',
            padding: '2px 6px',
            borderRadius: '4px',
            border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid #CBD5E1',
            fontSize: '0.9em',
            display: 'inline-block',
          }}
        >
          {textStr}
        </span>
      );
    case 'dualtone': { // 11. Dual-Tone Split (e.g. "ENT-PC-001")
      const dashIdx = textStr.indexOf('-');
      const spaceIdx = textStr.indexOf(' ');
      const splitIdx = dashIdx !== -1 ? dashIdx + 1 : (spaceIdx !== -1 ? spaceIdx + 1 : -1);
      if (splitIdx !== -1) {
        const prefix = textStr.slice(0, splitIdx);
        const suffix = textStr.slice(splitIdx);
        return (
          <span style={{ display: 'inline-flex', alignItems: 'center' }}>
            <span style={{ opacity: 0.55, fontWeight: 500, fontSize: '0.9em' }}>{prefix}</span>
            <span style={{ fontWeight: 800, color: accent?.primary || '#0F766E' }}>{suffix}</span>
          </span>
        );
      }
      return <span style={{ fontWeight: 700, color: accent?.primary || '#0F766E' }}>{textStr}</span>;
    }
    case 'tracking': // 12. Tracking Uppercase
      return (
        <span
          style={{
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.09em',
            fontSize: '0.88em',
            color: isDark ? '#E2E8F0' : '#1E293B',
          }}
        >
          {textStr}
        </span>
      );
    case 'italic': // 13. Italic Accent
      return (
        <span
          style={{
            fontWeight: 700,
            fontStyle: 'italic',
            color: accent?.primary || '#0F766E',
            letterSpacing: '0.01em',
          }}
        >
          {textStr}
        </span>
      );
    case 'embossed': // 14. Embossed 3D Sub-pixel
      return (
        <span
          style={{
            fontWeight: 800,
            color: isDark ? '#F8FAFC' : '#0F172A',
            textShadow: isDark ? '0 1px 2px rgba(0,0,0,0.8), 0 -1px 1px rgba(255,255,255,0.1)' : '0 1px 1px rgba(0,0,0,0.15)',
          }}
        >
          {textStr}
        </span>
      );
    default:
      return <span style={{ fontWeight: 700, color: isDark ? '#F8FAFC' : '#0F172A' }}>{textStr}</span>;
  }
}

/**
 * High-Density & Multi-Style Corporate/Enterprise Data Table Component
 * Supports 10 Distinct Visual Styles & 14 Text / Bold Styling Flavors
 */
export default function Table({
  columns = [],
  data = [],
  theme = 'light',
  scheme = 'teal',
  tableStyle = 'standard', // 'standard' | 'vibrant' | 'glass' | 'floating' | 'grid' | 'neon' | 'pastel' | 'separated' | 'accent-strip' | 'minimal'
  headerStyle = 'standard', // 'standard' | 'accent' | 'vibrant' | 'dark'
  headerBg,
  density = 'md', // 'sm' | 'md' | 'lg'
  radius = 'subtle', // 'sharp' | 'subtle' | 'curved' | 'pill'
  shadow = 'soft', // 'none' | 'soft' | 'floating' | 'glow'
  fontScale = 'md', // 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  fontWeight = 'normal', // 'light' (300) | 'normal' (400) | 'medium' (500) | 'semibold' (600) | 'bold' (700) | 'extrabold' (800)
  boldStyle = 'solid', // 'solid' | 'semibold' | 'extrabold' | 'gradient' | 'highlight' | 'neon' | 'wavy' | 'underline' | 'pill' | 'chip' | 'dualtone' | 'tracking' | 'italic' | 'embossed'
  titleWeight = 'bold', // 'normal' | 'bold' | 'extrabold'
  titleStyle = 'standard', // 'standard' | 'gradient' | 'badge' | 'underline'
  headerFontWeight = 'semibold', // 'normal' | 'semibold' | 'bold'
  headerCase = 'uppercase', // 'uppercase' | 'capitalize' | 'normal'
  fontFamily,
  bordered = false,
  zebra = true,
  hoverable = true,
  searchable = true,
  pagination = true,
  selectable = true,
  pageSize = 5,
  actions,
  title,
  subtitle,
  searchPlaceholder = 'Search table...',
  emptyText = 'No records found.',
  recordsFoundText = 'records found',
  showingText = 'Showing',
  toText = 'to',
  ofText = 'of',
  recordsText = 'records',
  prevText = '← Prev',
  nextText = 'Next →',
  className = '',
  style = {},
}) {
  const isDark = theme === 'dark' || tableStyle === 'neon' || scheme === 'obsidian';
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState([]);

  // Scheme colors
  const schemeAccents = {
    teal:     { primary: '#0F766E', bgLight: '#E6F7F2', border: '#7DD3C6', text: '#064E3B', vibrant: 'linear-gradient(135deg, #0F766E 0%, #0D9488 100%)' },
    sapphire: { primary: '#0284C7', bgLight: '#F0F9FF', border: '#7DD3FC', text: '#0369A1', vibrant: 'linear-gradient(135deg, #0369A1 0%, #0284C7 100%)' },
    emerald:  { primary: '#059669', bgLight: '#ECFDF5', border: '#6EE7B7', text: '#065F46', vibrant: 'linear-gradient(135deg, #065F46 0%, #059669 100%)' },
    cobalt:   { primary: '#2563EB', bgLight: '#EFF6FF', border: '#93C5FD', text: '#1E3A8A', vibrant: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)' },
    indigo:   { primary: '#4F46E5', bgLight: '#EEF2FF', border: '#A5B4FC', text: '#3730A3', vibrant: 'linear-gradient(135deg, #3730A3 0%, #4F46E5 100%)' },
    steel:    { primary: '#475569', bgLight: '#F8FAFC', border: '#CBD5E1', text: '#1E293B', vibrant: 'linear-gradient(135deg, #1E293B 0%, #475569 100%)' },
    sage:     { primary: '#15803D', bgLight: '#F0FDF4', border: '#86EFAC', text: '#14532D', vibrant: 'linear-gradient(135deg, #14532D 0%, #15803D 100%)' },
    violet:   { primary: '#7C3AED', bgLight: '#FAF5FF', border: '#C4B5FD', text: '#4C1D95', vibrant: 'linear-gradient(135deg, #4C1D95 0%, #7C3AED 100%)' },
    amber:    { primary: '#D97706', bgLight: '#FFFBEB', border: '#FCD34D', text: '#92400E', vibrant: 'linear-gradient(135deg, #92400E 0%, #D97706 100%)' },
    coral:    { primary: '#EA580C', bgLight: '#FFF7ED', border: '#FDBA74', text: '#9A3412', vibrant: 'linear-gradient(135deg, #C2410C 0%, #EA580C 100%)' },
    mocha:    { primary: '#78350F', bgLight: '#FDF8F3', border: '#D97706', text: '#451A03', vibrant: 'linear-gradient(135deg, #451A03 0%, #78350F 100%)' },
    rose:     { primary: '#E11D48', bgLight: '#FFF1F2', border: '#FDA4AF', text: '#9F1239', vibrant: 'linear-gradient(135deg, #9F1239 0%, #E11D48 100%)' },
    ruby:     { primary: '#BE123C', bgLight: '#FFF1F2', border: '#FDA4AF', text: '#881337', vibrant: 'linear-gradient(135deg, #881337 0%, #BE123C 100%)' },
    obsidian: { primary: '#38BDF8', bgLight: '#1E293B', border: '#38BDF8', text: '#38BDF8', vibrant: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)' },
  };

  const accent = schemeAccents[scheme] || schemeAccents.teal;

  // Font scale resolution
  const resolvedFontSize = {
    xs: '0.68rem',
    sm: '0.72rem',
    md: '0.78rem',
    lg: '0.86rem',
    xl: '0.94rem',
  }[fontScale] || '0.78rem';

  const resolvedFontWeight = {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  }[fontWeight] || 400;

  const resolvedTitleWeight = {
    normal: 500,
    bold: 700,
    extrabold: 800,
  }[titleWeight] || 700;

  const resolvedHeaderWeight = {
    normal: 500,
    semibold: 600,
    bold: 700,
  }[headerFontWeight] || 600;

  const resolvedHeaderCase = {
    uppercase: 'uppercase',
    capitalize: 'capitalize',
    normal: 'none',
  }[headerCase] || 'uppercase';

  // Density padding
  const densityStyles = {
    compact: { thPadding: '6px 10px', tdPadding: '5px 10px' },
    normal: { thPadding: '9px 12px', tdPadding: '8px 12px' },
    spacious: { thPadding: '13px 16px', tdPadding: '12px 16px' },
  }[density] || { thPadding: '9px 12px', tdPadding: '8px 12px' };

  // Radius styles
  const radiusStyles = {
    sharp: '4px',
    subtle: '8px',
    curved: '14px',
    pill: '20px',
  }[radius] || '12px';

  // Shadow styles
  const shadowStyles = {
    none: 'none',
    soft: isDark ? '0 4px 16px rgba(0,0,0,0.25)' : '0 2px 8px rgba(15, 23, 42, 0.04)',
    floating: isDark ? '0 12px 30px rgba(0,0,0,0.45)' : '0 10px 25px rgba(0,0,0,0.08)',
    glow: isDark ? `0 0 20px ${accent.primary}33` : `0 4px 20px ${accent.primary}25`,
  }[shadow] || (isDark ? '0 4px 16px rgba(0,0,0,0.25)' : '0 2px 8px rgba(15, 23, 42, 0.04)');

  // ─── 10 DISTINCT TABLE STYLE DEFINITIONS ─────────────────────────────────
  let containerBg = isDark ? '#1E293B' : '#FFFFFF';
  let containerBorder = isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid #E2E8F0';
  let containerShadow = shadowStyles;
  let containerRadius = radiusStyles;
  let containerBackdrop = 'none';

  let theadBackground = isDark ? '#0F172A' : '#F8FAFC';
  let theadTextColor = isDark ? '#94A3B8' : '#64748B';
  let theadBorderColor = isDark ? 'rgba(255, 255, 255, 0.08)' : '#E2E8F0';
  let rowSeparated = false;
  let isGridDense = bordered || tableStyle === 'grid';
  let leftStripBorder = false;

  // Custom Table Style Modifiers
  if (tableStyle === 'vibrant') {
    theadBackground = accent.vibrant;
    theadTextColor = '#FFFFFF';
    theadBorderColor = 'rgba(255, 255, 255, 0.2)';
    containerShadow = `0 10px 30px ${accent.primary}20`;
  } else if (tableStyle === 'glass') {
    containerBg = isDark ? 'rgba(19, 27, 42, 0.75)' : 'rgba(255, 255, 255, 0.78)';
    containerBackdrop = 'blur(16px)';
    containerBorder = isDark ? `1px solid ${accent.primary}33` : '1px solid rgba(255, 255, 255, 0.8)';
    containerShadow = isDark ? '0 12px 35px rgba(0,0,0,0.35)' : '0 10px 30px rgba(0,0,0,0.06)';
    theadBackground = isDark ? 'rgba(15, 23, 42, 0.6)' : `${accent.bgLight}99`;
    theadTextColor = isDark ? accent.primary : accent.text;
  } else if (tableStyle === 'floating') {
    containerRadius = '18px';
    containerShadow = isDark ? '0 20px 50px rgba(0,0,0,0.55)' : '0 18px 45px rgba(15, 23, 42, 0.09)';
    theadBackground = isDark ? '#0F172A' : accent.bgLight;
    theadTextColor = isDark ? '#38BDF8' : accent.text;
  } else if (tableStyle === 'grid') {
    isGridDense = true;
    containerRadius = '6px';
    theadBackground = isDark ? '#0B0F17' : '#F1F5F9';
    theadTextColor = isDark ? '#CBD5E1' : '#334155';
  } else if (tableStyle === 'neon') {
    containerBg = '#0B0F17';
    containerBorder = `1.5px solid ${accent.primary}`;
    containerShadow = `0 0 25px ${accent.primary}33`;
    theadBackground = '#131B2A';
    theadTextColor = accent.primary;
    theadBorderColor = `${accent.primary}44`;
  } else if (tableStyle === 'pastel') {
    containerBg = isDark ? '#162032' : accent.bgLight;
    containerBorder = `1px solid ${accent.border}`;
    theadBackground = isDark ? `${accent.primary}22` : '#FFFFFF';
    theadTextColor = accent.text;
  } else if (tableStyle === 'separated') {
    rowSeparated = true;
    containerBg = 'transparent';
    containerBorder = 'none';
    containerShadow = 'none';
    theadBackground = 'transparent';
  } else if (tableStyle === 'accent-strip') {
    leftStripBorder = true;
    containerBg = isDark ? '#1E293B' : '#FFFFFF';
    theadBackground = isDark ? '#0F172A' : '#F8FAFC';
    theadTextColor = accent.primary;
  } else if (tableStyle === 'minimal') {
    containerBg = 'transparent';
    containerBorder = 'none';
    containerShadow = 'none';
    theadBackground = 'transparent';
    theadBorderColor = isDark ? 'rgba(255, 255, 255, 0.12)' : '#CBD5E1';
    theadTextColor = isDark ? '#94A3B8' : '#475569';
  }

  // Header style manual override (if set explicitly)
  if (headerBg) {
    theadBackground = headerBg;
    theadTextColor = '#FFFFFF';
    theadBorderColor = 'rgba(255, 255, 255, 0.15)';
  } else if (headerStyle === 'accent') {
    theadBackground = isDark ? `${accent.primary}22` : accent.bgLight;
    theadTextColor = isDark ? accent.primary : accent.text;
    theadBorderColor = isDark ? `${accent.primary}44` : accent.border;
  } else if (headerStyle === 'subtle') {
    theadBackground = isDark ? '#1E293B' : '#F8FAFC';
    theadTextColor = isDark ? '#94A3B8' : '#475569';
    theadBorderColor = isDark ? 'rgba(255, 255, 255, 0.08)' : '#E2E8F0';
  } else if (headerStyle === 'solid') {
    theadBackground = isDark ? '#0F172A' : '#1E293B';
    theadTextColor = '#F8FAFC';
    theadBorderColor = 'rgba(255, 255, 255, 0.12)';
  } else if (headerStyle === 'minimal') {
    theadBackground = 'transparent';
    theadTextColor = isDark ? '#94A3B8' : '#475569';
    theadBorderColor = isDark ? 'rgba(255, 255, 255, 0.12)' : '#E2E8F0';
  }

  // Filter data based on search query
  const filteredData = data.filter(row => {
    if (!searchQuery) return true;
    return Object.values(row).some(val =>
      String(val).toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredData.length / pageSize) || 1;
  const paginatedData = pagination
    ? filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize)
    : filteredData;

  const toggleSelectAll = () => {
    if (selectedRows.length === paginatedData.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(paginatedData.map((_, i) => i));
    }
  };

  const toggleSelectRow = (index) => {
    setSelectedRows(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  return (
    <div
      className={`ems-table-container ${className}`}
      style={{
        background: containerBg,
        border: containerBorder,
        borderLeft: leftStripBorder ? `5px solid ${accent.primary}` : containerBorder,
        borderRadius: containerRadius,
        boxShadow: containerShadow,
        backdropFilter: containerBackdrop,
        WebkitBackdropFilter: containerBackdrop,
        overflow: 'hidden',
        fontFamily: fontFamily || 'inherit',
        color: isDark ? '#F8FAFC' : '#0F172A',
        fontSize: resolvedFontSize,
        fontWeight: resolvedFontWeight,
        transition: 'all 0.2s ease',
        ...style
      }}
    >
      {/* ── Table Top Toolbar ── */}
      {(title || searchable || actions) && (
        <div
          style={{
            padding: '12px 16px',
            borderBottom: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid #F1F5F9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexWrap: 'wrap',
            background: isDark ? 'rgba(15, 23, 42, 0.4)' : (tableStyle === 'glass' ? 'rgba(255,255,255,0.4)' : '#FAFBFB'),
          }}
        >
          {/* Title and Subtitle */}
          <div>
            {title && (
              <h4
                style={{
                  margin: 0,
                  fontSize: fontScale === 'xl' ? '1.05rem' : fontScale === 'lg' ? '0.96rem' : fontScale === 'xs' ? '0.80rem' : '0.86rem',
                  fontWeight: resolvedTitleWeight,
                  color: isDark ? '#F8FAFC' : '#0F172A',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  ...(titleStyle === 'gradient' ? {
                    background: accent.vibrant,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  } : {}),
                  ...(titleStyle === 'underline' ? {
                    borderBottom: `2.5px solid ${accent.primary}`,
                    paddingBottom: '2px',
                  } : {}),
                  ...(titleStyle === 'badge' ? {
                    background: isDark ? `${accent.primary}22` : accent.bgLight,
                    color: accent.primary,
                    padding: '3px 9px',
                    borderRadius: '6px',
                    border: `1px solid ${accent.border}`,
                  } : {}),
                }}
              >
                {title}
              </h4>
            )}
            {subtitle && (
              <p style={{ margin: '2px 0 0 0', fontSize: fontScale === 'xl' ? '0.78rem' : fontScale === 'xs' ? '0.65rem' : '0.70rem', color: isDark ? '#94A3B8' : '#64748B' }}>
                {subtitle} ({filteredData.length} {recordsFoundText})
              </p>
            )}
          </div>

          {/* Right Tools (Search & Actions) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {searchable && (
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '8px', top: '50%', transform: 'translateY(-50%)', fontSize: '0.75rem', opacity: 0.5 }}>
                  🔍
                </span>
                <input
                  type="text"
                  placeholder={searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  style={{
                    padding: '5px 10px 5px 26px',
                    borderRadius: '6px',
                    border: isDark ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid #CBD5E1',
                    background: isDark ? '#0B0F17' : '#FFFFFF',
                    color: isDark ? '#F8FAFC' : '#0F172A',
                    fontSize: '0.75rem',
                    outline: 'none',
                    fontFamily: 'inherit',
                  }}
                />
              </div>
            )}
            {actions}
          </div>
        </div>
      )}

      {/* ── Main Data Table ── */}
      <div style={{ overflowX: 'auto', padding: rowSeparated ? '6px 8px' : 0 }}>
        <table
          style={{
            width: '100%',
            borderCollapse: rowSeparated ? 'separate' : 'collapse',
            borderSpacing: rowSeparated ? '0 6px' : 0,
            fontSize: resolvedFontSize,
          }}
        >
          <thead>
            <tr
              style={{
                background: theadBackground,
                borderBottom: rowSeparated ? 'none' : `1px solid ${theadBorderColor}`,
              }}
            >
              {selectable && (
                <th style={{ width: '36px', padding: densityStyles.thPadding, textAlign: 'center' }}>
                  <input
                    type="checkbox"
                    checked={selectedRows.length === paginatedData.length && paginatedData.length > 0}
                    onChange={toggleSelectAll}
                    style={{ cursor: 'pointer', accentColor: accent.primary }}
                  />
                </th>
              )}
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  style={{
                    padding: densityStyles.thPadding,
                    textAlign: col.align || 'left',
                    fontWeight: resolvedHeaderWeight,
                    fontSize: fontScale === 'xl' ? '0.78rem' : fontScale === 'lg' ? '0.72rem' : fontScale === 'xs' ? '0.64rem' : '0.67rem',
                    textTransform: resolvedHeaderCase,
                    letterSpacing: '0.04em',
                    color: theadTextColor,
                    whiteSpace: 'nowrap',
                    width: col.width || 'auto',
                    borderRight: isGridDense ? (isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid #E2E8F0') : 'none',
                  }}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0)} style={{ textAlign: 'center', padding: '30px 16px', color: '#94A3B8' }}>
                  {emptyText}
                </td>
              </tr>
            ) : (
              paginatedData.map((row, rowIdx) => {
                const isSelected = selectedRows.includes(rowIdx);
                const isZebraRow = zebra && rowIdx % 2 === 1;

                const rowBg = rowSeparated
                  ? (isSelected ? (isDark ? 'rgba(56, 189, 248, 0.18)' : accent.bgLight) : (isDark ? '#1E293B' : '#FFFFFF'))
                  : (isSelected
                    ? (isDark ? 'rgba(56, 189, 248, 0.14)' : accent.bgLight)
                    : (isZebraRow ? (isDark ? 'rgba(255, 255, 255, 0.03)' : '#F8FAFB') : 'transparent'));

                return (
                  <tr
                    key={rowIdx}
                    onClick={() => selectable && toggleSelectRow(rowIdx)}
                    style={{
                      background: rowBg,
                      borderBottom: rowSeparated ? 'none' : (isDark ? '1px solid rgba(255, 255, 255, 0.04)' : '1px solid #F1F5F9'),
                      boxShadow: rowSeparated ? (isDark ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 6px rgba(15, 23, 42, 0.04)') : 'none',
                      cursor: hoverable ? 'pointer' : 'default',
                      transition: 'all 0.12s ease',
                    }}
                  >
                    {selectable && (
                      <td
                        style={{
                          width: '36px',
                          padding: densityStyles.tdPadding,
                          textAlign: 'center',
                          borderRight: isGridDense ? (isDark ? '1px solid rgba(255, 255, 255, 0.04)' : '1px solid #F1F5F9') : 'none',
                          borderRadius: rowSeparated ? '8px 0 0 8px' : 0,
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => {}}
                          style={{ cursor: 'pointer', accentColor: accent.primary }}
                        />
                      </td>
                    )}
                    {columns.map((col, colIdx) => {
                      const isFirst = colIdx === 0 && !selectable;
                      const isLast = colIdx === columns.length - 1;
                      return (
                        <td
                          key={colIdx}
                          style={{
                            padding: densityStyles.tdPadding,
                            textAlign: col.align || 'left',
                            color: col.isTitle ? (isDark ? '#F8FAFC' : '#0F172A') : (isDark ? '#CBD5E1' : '#334155'),
                            fontWeight: col.isTitle ? (resolvedFontWeight > 400 ? '700' : '600') : resolvedFontWeight,
                            fontSize: resolvedFontSize,
                            fontFamily: col.monospace ? 'ui-monospace, monospace' : 'inherit',
                            whiteSpace: col.noWrap ? 'nowrap' : 'normal',
                            borderRight: isGridDense && !isLast ? (isDark ? '1px solid rgba(255, 255, 255, 0.04)' : '1px solid #F1F5F9') : 'none',
                            borderRadius: rowSeparated
                              ? (isFirst ? '8px 0 0 8px' : (isLast ? '0 8px 8px 0' : 0))
                              : 0,
                          }}
                        >
                          {col.render
                            ? col.render(row[col.accessor], row)
                            : ((col.isTitle || col.boldStyle)
                              ? formatTextStyle(row[col.accessor], col.boldStyle || boldStyle, accent, isDark)
                              : row[col.accessor])}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* ── Table Footer (Pagination) ── */}
      {pagination && filteredData.length > 0 && (
        <div
          style={{
            padding: '10px 16px',
            borderTop: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid #F1F5F9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: fontScale === 'xs' ? '0.64rem' : '0.72rem',
            color: isDark ? '#94A3B8' : '#64748B',
            background: isDark ? 'rgba(15, 23, 42, 0.3)' : '#FAFBFB',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          <div>
            {showingText} <strong>{Math.min(filteredData.length, (currentPage - 1) * pageSize + 1)}</strong> {toText}{' '}
            <strong>{Math.min(filteredData.length, currentPage * pageSize)}</strong> {ofText}{' '}
            <strong>{filteredData.length}</strong> {recordsText}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              style={{
                padding: '4px 8px',
                borderRadius: '5px',
                border: isDark ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid #CBD5E1',
                background: isDark ? '#0B0F17' : '#FFFFFF',
                color: isDark ? '#F8FAFC' : '#0F172A',
                cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                opacity: currentPage === 1 ? 0.4 : 1,
                fontSize: '0.70rem',
                fontFamily: 'inherit',
              }}
            >
              {prevText}
            </button>

            <span style={{ padding: '0 6px', fontWeight: '600' }}>
              {currentPage} / {totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              style={{
                padding: '4px 8px',
                borderRadius: '5px',
                border: isDark ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid #CBD5E1',
                background: isDark ? '#0B0F17' : '#FFFFFF',
                color: isDark ? '#F8FAFC' : '#0F172A',
                cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                opacity: currentPage === totalPages ? 0.4 : 1,
                fontSize: '0.70rem',
                fontFamily: 'inherit',
              }}
            >
              {nextText}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
