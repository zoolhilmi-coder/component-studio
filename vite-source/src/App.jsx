'use client';
import React, { useState, useMemo } from 'react';
const Link = ({href, children, ...props}) => <a href={href} {...props}>{children}</a>;
import Modal from './components/Modal';
import { ConfirmDialog, AlertDialog } from './components/Dialog';
import Button from './components/Button';
import Card from './components/Card';
import Table, { formatTextStyle } from './components/Table';
import Alert, { ALERT_ANIMATIONS } from './components/Alert';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import Pagination from './components/Pagination';

// ─── 14 Curated Enterprise, Enterprise & Modern Color Schemes ────────────────
const SCHEMES = {
  teal: {
    id: 'teal',
    name: 'Corporate Teal',
    category: 'Enterprise',
    headerVibrant: 'linear-gradient(135deg, #0F766E 0%, #0D9488 100%)',
    headerSoft: 'linear-gradient(135deg, #E6F7F2 0%, #EAF6FF 100%)',
    primary: '#0F766E',
    badgeMain: { bg: 'rgba(219, 244, 240, 0.7)', text: '#0F766E', border: 'rgba(173, 223, 216, 0.6)' },
    badgeSub:  { bg: 'rgba(237, 255, 246, 0.7)', text: '#07583B', border: 'rgba(205, 249, 231, 0.6)' },
    dots: ['#14B8A6', '#F59E0B', '#EC4899', '#3B82F6', '#EF4444'],
  },
  sapphire: {
    id: 'sapphire',
    name: 'Ocean Sapphire',
    category: 'Enterprise',
    headerVibrant: 'linear-gradient(135deg, #0369A1 0%, #0284C7 100%)',
    headerSoft: 'linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 100%)',
    primary: '#0284C7',
    badgeMain: { bg: 'rgba(224, 242, 254, 0.7)', text: '#0284C7', border: 'rgba(186, 230, 253, 0.6)' },
    badgeSub:  { bg: 'rgba(240, 249, 255, 0.7)', text: '#0369A1', border: 'rgba(186, 230, 253, 0.6)' },
    dots: ['#0EA5E9', '#06B6D4', '#6366F1', '#10B981', '#F59E0B'],
  },
  emerald: {
    id: 'emerald',
    name: 'Emerald Health',
    category: 'Nature',
    headerVibrant: 'linear-gradient(135deg, #065F46 0%, #059669 100%)',
    headerSoft: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)',
    primary: '#059669',
    badgeMain: { bg: 'rgba(209, 250, 229, 0.7)', text: '#059669', border: 'rgba(167, 243, 208, 0.6)' },
    badgeSub:  { bg: 'rgba(236, 253, 245, 0.7)', text: '#065F46', border: 'rgba(167, 243, 208, 0.6)' },
    dots: ['#10B981', '#34D399', '#F59E0B', '#3B82F6', '#EF4444'],
  },
  cobalt: {
    id: 'cobalt',
    name: 'Modern Cobalt',
    category: 'Enterprise',
    headerVibrant: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
    headerSoft: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)',
    primary: '#2563EB',
    badgeMain: { bg: 'rgba(219, 234, 254, 0.7)', text: '#1D4ED8', border: 'rgba(191, 219, 254, 0.6)' },
    badgeSub:  { bg: 'rgba(224, 242, 254, 0.7)', text: '#0369A1', border: 'rgba(186, 230, 253, 0.6)' },
    dots: ['#3B82F6', '#6366F1', '#EC4899', '#10B981', '#F59E0B'],
  },
  indigo: {
    id: 'indigo',
    name: 'Midnight Indigo',
    category: 'Enterprise',
    headerVibrant: 'linear-gradient(135deg, #3730A3 0%, #4F46E5 100%)',
    headerSoft: 'linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)',
    primary: '#4F46E5',
    badgeMain: { bg: 'rgba(224, 231, 255, 0.7)', text: '#4338CA', border: 'rgba(199, 210, 254, 0.6)' },
    badgeSub:  { bg: 'rgba(238, 242, 255, 0.7)', text: '#3730A3', border: 'rgba(199, 210, 254, 0.6)' },
    dots: ['#6366F1', '#8B5CF6', '#EC4899', '#10B981', '#F59E0B'],
  },
  steel: {
    id: 'steel',
    name: 'Graphite Steel',
    category: 'Enterprise',
    headerVibrant: 'linear-gradient(135deg, #1E293B 0%, #475569 100%)',
    headerSoft: 'linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 100%)',
    primary: '#475569',
    badgeMain: { bg: 'rgba(241, 245, 249, 0.7)', text: '#334155', border: 'rgba(203, 213, 225, 0.6)' },
    badgeSub:  { bg: 'rgba(248, 250, 252, 0.7)', text: '#1E293B', border: 'rgba(203, 213, 225, 0.6)' },
    dots: ['#64748B', '#475569', '#3B82F6', '#10B981', '#F59E0B'],
  },
  sage: {
    id: 'sage',
    name: 'Nordic Sage',
    category: 'Nature',
    headerVibrant: 'linear-gradient(135deg, #14532D 0%, #15803D 100%)',
    headerSoft: 'linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%)',
    primary: '#15803D',
    badgeMain: { bg: 'rgba(220, 252, 231, 0.7)', text: '#15803D', border: 'rgba(187, 247, 208, 0.6)' },
    badgeSub:  { bg: 'rgba(240, 253, 244, 0.7)', text: '#166534', border: 'rgba(187, 247, 208, 0.6)' },
    dots: ['#22C55E', '#10B981', '#F59E0B', '#3B82F6', '#EF4444'],
  },
  violet: {
    id: 'violet',
    name: 'Royal Violet',
    category: 'Modern',
    headerVibrant: 'linear-gradient(135deg, #4C1D95 0%, #7C3AED 100%)',
    headerSoft: 'linear-gradient(135deg, #FAF5FF 0%, #EDE9FE 100%)',
    primary: '#7C3AED',
    badgeMain: { bg: 'rgba(237, 233, 254, 0.7)', text: '#6D28D9', border: 'rgba(221, 214, 254, 0.6)' },
    badgeSub:  { bg: 'rgba(245, 243, 255, 0.7)', text: '#5B21B6', border: 'rgba(221, 214, 254, 0.6)' },
    dots: ['#8B5CF6', '#EC4899', '#3B82F6', '#10B981', '#F59E0B'],
  },
  amber: {
    id: 'amber',
    name: 'Sunset Amber',
    category: 'Warm',
    headerVibrant: 'linear-gradient(135deg, #92400E 0%, #D97706 100%)',
    headerSoft: 'linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)',
    primary: '#D97706',
    badgeMain: { bg: 'rgba(254, 243, 199, 0.7)', text: '#92400E', border: 'rgba(253, 230, 138, 0.6)' },
    badgeSub:  { bg: 'rgba(255, 251, 235, 0.7)', text: '#B45309', border: 'rgba(253, 230, 138, 0.6)' },
    dots: ['#F59E0B', '#EF4444', '#10B981', '#6366F1', '#EC4899'],
  },
  coral: {
    id: 'coral',
    name: 'Coral Flame',
    category: 'Warm',
    headerVibrant: 'linear-gradient(135deg, #C2410C 0%, #EA580C 100%)',
    headerSoft: 'linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 100%)',
    primary: '#EA580C',
    badgeMain: { bg: 'rgba(255, 237, 213, 0.7)', text: '#C2410C', border: 'rgba(254, 215, 170, 0.6)' },
    badgeSub:  { bg: 'rgba(255, 247, 237, 0.7)', text: '#9A3412', border: 'rgba(254, 215, 170, 0.6)' },
    dots: ['#FB923C', '#F97316', '#EF4444', '#10B981', '#6366F1'],
  },
  mocha: {
    id: 'mocha',
    name: 'Mocha Latte',
    category: 'Warm',
    headerVibrant: 'linear-gradient(135deg, #451A03 0%, #78350F 100%)',
    headerSoft: 'linear-gradient(135deg, #FDF8F3 0%, #F5EBE1 100%)',
    primary: '#78350F',
    badgeMain: { bg: 'rgba(245, 235, 225, 0.7)', text: '#78350F', border: 'rgba(231, 215, 201, 0.6)' },
    badgeSub:  { bg: 'rgba(253, 248, 243, 0.7)', text: '#451A03', border: 'rgba(231, 215, 201, 0.6)' },
    dots: ['#92400E', '#B45309', '#D97706', '#10B981', '#3B82F6'],
  },
  rose: {
    id: 'rose',
    name: 'Rose Corporate',
    category: 'Care',
    headerVibrant: 'linear-gradient(135deg, #9F1239 0%, #E11D48 100%)',
    headerSoft: 'linear-gradient(135deg, #FFF1F2 0%, #FFE4E6 100%)',
    primary: '#E11D48',
    badgeMain: { bg: 'rgba(255, 228, 230, 0.7)', text: '#BE123C', border: 'rgba(254, 205, 211, 0.6)' },
    badgeSub:  { bg: 'rgba(255, 241, 242, 0.7)', text: '#9F1239', border: 'rgba(254, 205, 211, 0.6)' },
    dots: ['#F43F5E', '#8B5CF6', '#3B82F6', '#10B981', '#F59E0B'],
  },
  ruby: {
    id: 'ruby',
    name: 'Ruby Crimson',
    category: 'Care',
    headerVibrant: 'linear-gradient(135deg, #881337 0%, #BE123C 100%)',
    headerSoft: 'linear-gradient(135deg, #FFF1F2 0%, #FFE4E6 100%)',
    primary: '#BE123C',
    badgeMain: { bg: 'rgba(255, 228, 230, 0.7)', text: '#BE123C', border: 'rgba(254, 205, 211, 0.6)' },
    badgeSub:  { bg: 'rgba(255, 241, 242, 0.7)', text: '#881337', border: 'rgba(254, 205, 211, 0.6)' },
    dots: ['#E11D48', '#BE123C', '#F59E0B', '#3B82F6', '#10B981'],
  },
  obsidian: {
    id: 'obsidian',
    name: 'Obsidian Cyan (Dark)',
    category: 'Cyber',
    headerVibrant: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
    headerSoft: 'linear-gradient(135deg, #0B0F17 0%, #1E293B 100%)',
    primary: '#38BDF8',
    badgeMain: { bg: 'rgba(56, 189, 248, 0.15)', text: '#38BDF8', border: 'rgba(56, 189, 248, 0.35)' },
    badgeSub:  { bg: 'rgba(15, 23, 42, 0.8)', text: '#38BDF8', border: 'rgba(56, 189, 248, 0.25)' },
    dots: ['#38BDF8', '#06B6D4', '#6366F1', '#10B981', '#F59E0B'],
  },

  space_gray: {
    id: 'space_gray',
    name: 'Space Gray',
    category: 'Metallic',
    headerVibrant: 'linear-gradient(135deg, #272729 0%, #424245 100%)',
    headerSoft: 'linear-gradient(135deg, #F5F5F7 0%, #E5E5EA 100%)',
    primary: '#424245',
    badgeMain: { bg: 'rgba(229, 229, 234, 0.7)', text: '#1D1D1F', border: 'rgba(209, 209, 214, 0.6)' },
    badgeSub:  { bg: 'rgba(242, 242, 247, 0.7)', text: '#272729', border: 'rgba(209, 209, 214, 0.6)' },
    dots: ['#86868B', '#424245', '#1D1D1F', '#F59E0B', '#3B82F6'],
  },
  silver: {
    id: 'silver',
    name: 'Metallic Silver',
    category: 'Metallic',
    headerVibrant: 'linear-gradient(135deg, #86868B 0%, #AEAEB2 100%)',
    headerSoft: 'linear-gradient(135deg, #F2F2F7 0%, #E5E5EA 100%)',
    primary: '#86868B',
    badgeMain: { bg: 'rgba(242, 242, 247, 0.7)', text: '#424245', border: 'rgba(209, 209, 214, 0.6)' },
    badgeSub:  { bg: 'rgba(242, 242, 247, 0.4)', text: '#86868B', border: 'rgba(209, 209, 214, 0.6)' },
    dots: ['#AEAEB2', '#86868B', '#1D1D1F', '#3B82F6', '#F59E0B'],
  },
  titanium: {
    id: 'titanium',
    name: 'Natural Titanium',
    category: 'Metallic',
    headerVibrant: 'linear-gradient(135deg, #6C6861 0%, #95918A 100%)',
    headerSoft: 'linear-gradient(135deg, #F3F1ED 0%, #E6E4E0 100%)',
    primary: '#6C6861',
    badgeMain: { bg: 'rgba(230, 228, 224, 0.7)', text: '#46433F', border: 'rgba(210, 207, 202, 0.6)' },
    badgeSub:  { bg: 'rgba(243, 241, 237, 0.7)', text: '#6C6861', border: 'rgba(210, 207, 202, 0.6)' },
    dots: ['#95918A', '#6C6861', '#46433F', '#F59E0B', '#3B82F6'],
  },
  midnight: {
    id: 'midnight',
    name: 'Midnight Aluminum',
    category: 'Metallic',
    headerVibrant: 'linear-gradient(135deg, #0A0D15 0%, #161A25 100%)',
    headerSoft: 'linear-gradient(135deg, #EEF0F4 0%, #DFE2E8 100%)',
    primary: '#161A25',
    badgeMain: { bg: 'rgba(223, 226, 232, 0.7)', text: '#0A0D15', border: 'rgba(200, 204, 212, 0.6)' },
    badgeSub:  { bg: 'rgba(238, 240, 244, 0.7)', text: '#161A25', border: 'rgba(200, 204, 212, 0.6)' },
    dots: ['#2F3647', '#161A25', '#0A0D15', '#3B82F6', '#10B981'],
  },
  starlight: {
    id: 'starlight',
    name: 'Starlight',
    category: 'Metallic',
    headerVibrant: 'linear-gradient(135deg, #A8A196 0%, #C8C3B9 100%)',
    headerSoft: 'linear-gradient(135deg, #F9F8F5 0%, #EBE8E3 100%)',
    primary: '#A8A196',
    badgeMain: { bg: 'rgba(243, 240, 235, 0.7)', text: '#767066', border: 'rgba(226, 222, 215, 0.6)' },
    badgeSub:  { bg: 'rgba(249, 248, 245, 0.7)', text: '#A8A196', border: 'rgba(226, 222, 215, 0.6)' },
    dots: ['#C8C3B9', '#A8A196', '#767066', '#F59E0B', '#3B82F6'],
  },
};

const FONTS = {
  jakarta: { id: 'jakarta', name: 'Plus Jakarta Sans', family: '"Plus Jakarta Sans", sans-serif', badge: 'Geometric Sans' },
  inter: { id: 'inter', name: 'Inter', family: '"Inter", sans-serif', badge: 'Standard Clean' },
  roboto: { id: 'roboto', name: 'Roboto', family: '"Roboto", sans-serif', badge: 'Modern Neo-Grotesque' },
  outfit: { id: 'outfit', name: 'Outfit', family: '"Outfit", sans-serif', badge: 'Display Modern' },
  dmsans: { id: 'dmsans', name: 'DM Sans', family: '"DM Sans", sans-serif', badge: 'Clean Minimal' },
  poppins: { id: 'poppins', name: 'Poppins', family: '"Poppins", sans-serif', badge: 'Rounded Geometric' },
  mono: { id: 'mono', name: 'JetBrains Mono', family: '"JetBrains Mono", monospace', badge: 'Code / Technical' },
  fira: { id: 'fira', name: 'Fira Code', family: '"Fira Code", monospace', badge: 'Technical Monospace' },
};

const TEXT_BOLD_STYLES = [
  { id: 'solid', label: '1. ⬛ Solid Bold (700)', name: 'Solid Bold', tag: 'Standard 700', desc: 'Standard crisp high-contrast bold weight' },
  { id: 'semibold', label: '2. 💎 Semi-Bold Crisp (600)', name: 'Semi-Bold Crisp', tag: 'Semi 600', desc: 'Modern, balanced & clean weight' },
  { id: 'extrabold', label: '3. 💥 Ultra-Heavy (800)', name: 'Ultra-Heavy', tag: 'Ultra 800', desc: 'Maximum visual emphasis & solid punch' },
  { id: 'gradient', label: '4. 🌈 Lush Gradient Bold', name: 'Lush Gradient', tag: 'Gradient', desc: 'Vibrant dual-tone text color gradient' },
  { id: 'highlight', label: '5. 🖍️ Pastel Marker Highlight', name: 'Pastel Highlight', tag: 'Highlight', desc: 'Soft highlighter marker background tint' },
  { id: 'neon', label: '6. ⚡ Cyber Neon Glow', name: 'Cyber Neon Glow', tag: 'Neon Glow', desc: 'High-definition neon text-shadow glow' },
  { id: 'wavy', label: '7. 〰️ Wavy Accent Underline', name: 'Wavy Underline', tag: 'Wavy Line', desc: 'Aesthetic thick wavy underline accent' },
  { id: 'underline', label: '8. ➖ Solid Accent Underline', name: 'Solid Underline', tag: 'Solid Line', desc: 'Crisp solid underline in theme accent' },
  { id: 'pill', label: '9. 💊 Tinted Capsule Pill', name: 'Tinted Capsule', tag: 'Pill Capsule', desc: 'Oval capsule badge with pastel background' },
  { id: 'chip', label: '10. 🏷️ Monospace Framed Chip', name: 'Framed Chip', tag: 'Mono Chip', desc: 'Framed technical monospace chip box' },
  { id: 'dualtone', label: '11. 🌗 Dual-Tone Split', name: 'Dual-Tone Split', tag: 'Dual Tone', desc: 'Muted prefix (400) + Bold accent key (800)' },
  { id: 'tracking', label: '12. 🔠 Tracking Uppercase', name: 'Tracking Uppercase', tag: 'Tracking', desc: 'Spacious uppercase letter-spacing' },
  { id: 'italic', label: '13. 🪄 Italic Slanted Accent', name: 'Italic Accent', tag: 'Italic Accent', desc: 'Elegant slanted italic text with theme tint' },
  { id: 'embossed', label: '14. 🗿 Embossed 3D Sub-pixel', name: 'Embossed 3D', tag: 'Embossed 3D', desc: 'Subtle 3D letterpress depth shadow' },
];

const MODAL_CHOICES = [
  { id: 'glass', name: 'Option 1: Classic Corporate Glass (Frosted Glass)', style: 'glass' },
  { id: 'elevated', name: 'Option 2: Elevated Modern Floating (Deep Shadow)', style: 'elevated' },
  { id: 'minimal', name: 'Option 3: Enterprise Minimalist Sharp (6px Sharp)', style: 'minimal' },
  { id: 'sheet', name: 'Option 4: Floating Action Sheet (3px Accent Strip)', style: 'sheet' },
  { id: 'neon', name: 'Option 5: Cyber Titanium Dark Neon (Neon Frame)', style: 'neon' },
];

const PAGINATION_STYLES = [
  { id: 'pills', label: '1. 💊 Rounded Active Pills', desc: 'Floating rounded active pill buttons with theme background' },
  { id: 'outlined', label: '2. 📦 Modern Outlined', desc: 'Framed boxes with clean border strokes' },
  { id: 'glass', label: '3. 🫧 Frosted Glass', desc: 'Translucent glassmorphic backdrop blur effect' },
  { id: 'segmented', label: '4. 🎚️ Segmented Bar', desc: 'Continuous unified joined segmented button group' },
  { id: 'floating', label: '5. 🚀 3D Floating Shadow', desc: 'Elevated floating shadows with smooth transitions' },
  { id: 'minimal', label: '6. 📄 Minimalist Text', desc: 'Clean borderless compact text navigation' },
];

const ALERT_STYLES = [
  { id: 'toast', label: '1. 💊 Toast Pill', desc: 'Compact floating pill notification' },
  { id: 'banner', label: '2. 🏷️ Accent Banner', desc: 'Full width banner with 5px left accent bar' },
  { id: 'soft', label: '3. 🎨 Soft Tint Card', desc: 'Soft pastel background tint' },
  { id: 'glass', label: '4. 🫧 Frosted Glass', desc: 'Backdrop blur 16px frosted translucent glass' },
  { id: 'solid', label: '5. ⬛ Vibrant Solid', desc: 'High-contrast bold solid background' },
  { id: 'neon', label: '6. ⚡ Cyber Neon', desc: 'Obsidian dark with glowing neon border' },
];

const ICONS_MAP = {
  none: '',
  save: '💾',
  plus: '➕',
  search: '🔍',
  trash: '🗑️',
  edit: '✏️',
  check: '✓',
  settings: '⚙️',
  download: '📥',
  print: '🖨️'
};

const SAMPLE_TABLE_DATA = [
  { code: 'ENT-PC-001', type: 'Officer Workstation', dept: 'Director Office', ip: '10.12.1.10', status: 'Active', user: 'Mr. Director', role: 'Enterprise Director', initials: 'HD', lastSeen: 'Today, 09:15' },
  { code: 'ENT-WS-002', type: 'Analytics Workstation', dept: 'Finance Dept', ip: '10.12.3.45', status: 'Active', user: 'Technical Officer', role: 'Data Analyst U29', initials: 'RO', lastSeen: 'Today, 09:12' },
  { code: 'ENT-PRT-003', type: 'Laser Printer', dept: 'Dept 5 (Marketing)', ip: '10.12.5.20', status: 'Warning', user: 'Team Lead', role: 'Unit Supervisor U32', initials: 'HN', lastSeen: 'Yesterday, 18:30' },
  { code: 'ENT-PC-004', type: 'Corporate Dept PC', dept: 'Dept 2 (Operations)', ip: '10.12.2.14', status: 'Active', user: 'Mr. Dept Officer', role: 'Operations Officer UD48', initials: 'WO', lastSeen: 'Today, 08:45' },
  { code: 'ENT-SVR-005', type: 'BMP Server', dept: 'IT Server Room', ip: '10.12.0.5', status: 'Active', user: 'IT Systems Unit', role: 'Systems Engineer F41', initials: 'IT', lastSeen: 'Today, 09:20' },
  { code: 'ENT-PC-006', type: 'Reception PC', dept: 'Customer Service', ip: '10.12.8.11', status: 'Offline', user: 'Front Desk', role: 'Admin Assistant N19', initials: 'AD', lastSeen: 'Aug 16, 2026' },
  { code: 'ENT-TAB-007', type: 'Digital Dept Tablet', dept: 'Dept 3 (Sales)', ip: '10.12.3.88', status: 'Active', user: 'Duty Staff', role: 'Staff Member U29', initials: 'SN', lastSeen: 'Today, 07:10' },
];

const TABLE_STYLES = [
  { id: 'standard', label: '1. 🏢 Classic Corporate', desc: 'Minimalist clean white with crisp borders' },
  { id: 'vibrant', label: '2. 🌈 Vibrant Executive', desc: 'Lush gradient thead & glowing shadow' },
  { id: 'glass', label: '3. 🫧 Frosted Glass', desc: 'Backdrop blur 16px frosted translucent glass' },
  { id: 'floating', label: '4. 🚀 3D Floating Elevated', desc: 'Deep 18px floating shadow & curved corners' },
  { id: 'grid', label: '5. ▦ Enterprise Dense Grid', desc: 'Full cell borders & compact data grid' },
  { id: 'neon', label: '6. ⚡ Cyber Titanium Neon', desc: 'Dark obsidian & glowing neon cyan/teal' },
  { id: 'pastel', label: '7. 🎨 Soft Pastel Tint', desc: 'Soothing theme tint background for departments' },
  { id: 'separated', label: '8. 🃏 Card Rows (Floating)', desc: 'Each row is an individual floating pill card' },
  { id: 'accent-strip', label: '9. 🏷️ Left Accent Strip', desc: '5px solid accent indicator bar' },
  { id: 'minimal', label: '10. 📄 Minimalist Paper', desc: 'Zero side borders with hairline bottom lines' },
];

export default function UIPreviewHubPage() {
  const [activeTab, setActiveTab] = useState('table'); // 'table' | 'pagination' | 'modal' | 'typography' | 'button' | 'card' | 'alert' | 'sidebar' | 'footer'
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(true);
  const [exportStack, setExportStack] = useState('react');
  const [iconPack, setIconPack] = useState('lucide');
  const [targetModuleName, setTargetModuleName] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [copiedSection, setCopiedSection] = useState('');
  const [activeModal, setActiveModal] = useState(null);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [isPromptModalOpen, setIsPromptModalOpen] = useState(false);
  const [activePromptText, setActivePromptText] = useState('');

  // 📊 1. Table Customizer State
  const [tableStyleChoice, setTableStyleChoice] = useState('standard');
  const [tableSchemeKey, setTableSchemeKey] = useState('steel');
  const [tableThemeMode, setTableThemeMode] = useState('light');
  const [tableFontKey, setTableFontKey] = useState('jakarta');
  const [tableFontScale, setTableFontScale] = useState('md');
  const [tableFontWeight, setTableFontWeight] = useState('normal');
  const [tableBoldStyle, setTableBoldStyle] = useState('gradient');
  const [tableDeviceStyle, setTableDeviceStyle] = useState('standard');
  const [tableIpStyle, setTableIpStyle] = useState('chip');
  const [tableTitleWeight, setTableTitleWeight] = useState('bold');
  const [tableTitleStyle, setTableTitleStyle] = useState('standard');
  const [tableHeaderCase, setTableHeaderCase] = useState('uppercase');
  const [tableBadgeStyle, setTableBadgeStyle] = useState('soft');
  const [tableUserStyle, setTableUserStyle] = useState('avatar');
  const [tableActionStyle, setTableActionStyle] = useState('dual');
  const [tableHeaderBgStyle, setTableHeaderBgStyle] = useState('accent');
  const [customHeaderBg, setCustomHeaderBg] = useState('#000000');
  const [tableDensity, setTableDensity] = useState('md');
  const [tableRadius, setTableRadius] = useState('curved');
  const [tableShadow, setTableShadow] = useState('floating');
  const [tableBordered, setTableBordered] = useState(false);
  const [tableSelectable, setTableSelectable] = useState(true);
  const [tableZebra, setTableZebra] = useState(true);
  const [tableHoverable, setTableHoverable] = useState(true);
  const [tableSearchable, setTableSearchable] = useState(true);
  const [tablePagination, setTablePagination] = useState(true);
  const [tablePageSize, setTablePageSize] = useState(5);

  // 🔢 2. Pagination Customizer State
  const [pgSchemeKey, setPgSchemeKey] = useState('steel');
  const [pgThemeMode, setPgThemeMode] = useState('light');
  const [pgRadius, setPgRadius] = useState('subtle');
  const [pgShadow, setPgShadow] = useState('soft');
  const [pgFontKey, setPgFontKey] = useState('jakarta');
  const [pgFontWeight, setPgFontWeight] = useState('semibold');
  const [pgStyle, setPgStyle] = useState('pills');
  const [pgSize, setPgSize] = useState('md');
  const [pgCurrentPage, setPgCurrentPage] = useState(3);
  const [pgTotalPages, setPgTotalPages] = useState(12);
  const [pgTotalRecords, setPgTotalRecords] = useState(120);
  const [pgPageSize, setPgPageSize] = useState(10);
  const [pgShowPageSizeSelect, setPgShowPageSizeSelect] = useState(true);
  const [pgShowRecordInfo, setPgShowRecordInfo] = useState(true);
  const [pgShowFirstLast, setPgShowFirstLast] = useState(true);
  const [pgShowJumpTo, setPgShowJumpTo] = useState(true);
  const [pgShowNumbers, setPgShowNumbers] = useState(true);

  // 🔤 Typography Showcase State
  const [typoCustomText, setTypoCustomText] = useState('ENT-PC-001 Workstation');
  const [typoSchemeKey, setTypoSchemeKey] = useState('steel');
  const [typoThemeMode, setTypoThemeMode] = useState('light');
  const [typoFontKey, setTypoFontKey] = useState('jakarta');
  const [typoFontWeight, setTypoFontWeight] = useState('bold');
  const [typoRadius, setTypoRadius] = useState('subtle');
  const [typoShadow, setTypoShadow] = useState('soft');

  // 🔘 3. Button Customizer State
  const [btnSchemeKey, setBtnSchemeKey] = useState('steel');
  const [btnThemeMode, setBtnThemeMode] = useState('light');
  const [btnRadius, setBtnRadius] = useState('subtle');
  const [btnShadow, setBtnShadow] = useState('soft');
  const [btnFontKey, setBtnFontKey] = useState('jakarta');
  const [btnFontWeight, setBtnFontWeight] = useState('semibold');
  const [btnVariant, setBtnVariant] = useState('primary');
  const [btnSize, setBtnSize] = useState('md');
  const [btnLoading, setBtnLoading] = useState(false);
  const [btnDisabled, setBtnDisabled] = useState(false);
  const [btnIconKey, setBtnIconKey] = useState('save');
  const [btnText, setBtnText] = useState('Save Record');

  // 🃏 4. Card Customizer State
  const [cardSchemeKey, setCardSchemeKey] = useState('steel');
  const [cardThemeMode, setCardThemeMode] = useState('light');
  const [cardRadius, setCardRadius] = useState('curved');
  const [cardShadow, setCardShadow] = useState('soft');
  const [cardFontKey, setCardFontKey] = useState('jakarta');
  const [cardFontWeight, setCardFontWeight] = useState('semibold');
  const [cardStyle, setCardStyle] = useState('glass');
  const [cardSize, setCardSize] = useState('md');
  const [cardHeaderVibrant, setCardHeaderVibrant] = useState(false);

  // 🫧 5. Modal Customizer State
  const [modalSchemeKey, setModalSchemeKey] = useState('steel');
  const [modalThemeMode, setModalThemeMode] = useState('light');
  const [modalRadius, setModalRadius] = useState('curved');
  const [modalShadow, setModalShadow] = useState('floating');
  const [modalFontKey, setModalFontKey] = useState('jakarta');
  const [modalFontWeight, setModalFontWeight] = useState('semibold');
  const [selectedModalChoice, setSelectedModalChoice] = useState('glass');
  const [modalSize, setModalSize] = useState('md');

  // ⚠️ 6. Alert Customizer State
  const [alertSchemeKey, setAlertSchemeKey] = useState('steel');
  const [alertThemeMode, setAlertThemeMode] = useState('light');
  const [alertRadius, setAlertRadius] = useState('pill');
  const [alertShadow, setAlertShadow] = useState('floating');
  const [alertFontKey, setAlertFontKey] = useState('jakarta');
  const [alertFontWeight, setAlertFontWeight] = useState('medium');
  const [alertVariant, setAlertVariant] = useState('success');
  const [alertSize, setAlertSize] = useState('xs'); // 'xs' (toast) | 'sm' | 'md' | 'lg'
  const [alertStyleChoice, setAlertStyleChoice] = useState('toast'); // 'toast' | 'banner' | 'soft' | 'glass' | 'solid' | 'neon'
  const [alertDismissible, setAlertDismissible] = useState(true);
  const [alertTitle, setAlertTitle] = useState('Operation Completed');
  const [alertMessage, setAlertMessage] = useState('New IT Hardware registration recorded successfully!');
  const [floatingToastDemo, setFloatingToastDemo] = useState(false);
  const [alertAnimation, setAlertAnimation] = useState('slide-down');
  const [alertAnimKey, setAlertAnimKey] = useState(0); // force remount to replay animation

  // 📑 7. Sidebar Customizer State
  const [sidebarSchemeKey, setSidebarSchemeKey] = useState('steel');
  const [sidebarThemeMode, setSidebarThemeMode] = useState('light');
  const [sidebarRadius, setSidebarRadius] = useState('subtle');
  const [sidebarShadow, setSidebarShadow] = useState('soft');
  const [sidebarFontKey, setSidebarFontKey] = useState('jakarta');
  const [sidebarFontWeight, setSidebarFontWeight] = useState('medium');

  // 🧭 8. Footer Customizer State
  const [footerSchemeKey, setFooterSchemeKey] = useState('steel');
  const [footerThemeMode, setFooterThemeMode] = useState('light');
  const [footerRadius, setFooterRadius] = useState('subtle');
  const [footerShadow, setFooterShadow] = useState('none');
  const [footerFontKey, setFooterFontKey] = useState('jakarta');
  const [footerFontWeight, setFooterFontWeight] = useState('normal');

  // Resolved Schemes
  const S_table = SCHEMES[tableSchemeKey] || SCHEMES.steel;
  const isDarkTable = tableThemeMode === 'dark' || tableSchemeKey === 'obsidian';
  const F_table = FONTS[tableFontKey] || FONTS.jakarta;

  const S_pagination = SCHEMES[pgSchemeKey] || SCHEMES.steel;
  const isDarkPagination = pgThemeMode === 'dark' || pgSchemeKey === 'obsidian';

  const S_btn = SCHEMES[btnSchemeKey] || SCHEMES.steel;
  const isDarkBtn = btnThemeMode === 'dark' || btnSchemeKey === 'obsidian';

  const S_card = SCHEMES[cardSchemeKey] || SCHEMES.steel;
  const isDarkCard = cardThemeMode === 'dark' || cardSchemeKey === 'obsidian';

  const S_modal = SCHEMES[modalSchemeKey] || SCHEMES.steel;
  const isDarkModal = modalThemeMode === 'dark' || modalSchemeKey === 'obsidian';

  const S_alert = SCHEMES[alertSchemeKey] || SCHEMES.steel;
  const isDarkAlert = alertThemeMode === 'dark' || alertSchemeKey === 'obsidian';

  const S_sidebar = SCHEMES[sidebarSchemeKey] || SCHEMES.steel;
  const isDarkSidebar = sidebarThemeMode === 'dark' || sidebarSchemeKey === 'obsidian';

  const S_footer = SCHEMES[footerSchemeKey] || SCHEMES.steel;
  const isDarkFooter = footerThemeMode === 'dark' || footerSchemeKey === 'obsidian';

  // Universal Basic Controls Mapping for active component
  const basicConfigMap = {
    table: {
      schemeKey: tableSchemeKey, setSchemeKey: setTableSchemeKey,
      themeMode: tableThemeMode, setThemeMode: setTableThemeMode,
      radius: tableRadius, setRadius: setTableRadius,
      shadow: tableShadow, setShadow: setTableShadow,
      fontKey: tableFontKey, setFontKey: setTableFontKey,
      fontWeight: tableFontWeight, setFontWeight: setTableFontWeight,
      activeScheme: S_table, isDark: isDarkTable,
    },
    pagination: {
      schemeKey: pgSchemeKey, setSchemeKey: setPgSchemeKey,
      themeMode: pgThemeMode, setThemeMode: setPgThemeMode,
      radius: pgRadius, setRadius: setPgRadius,
      shadow: pgShadow, setShadow: setPgShadow,
      fontKey: pgFontKey, setFontKey: setPgFontKey,
      fontWeight: pgFontWeight, setFontWeight: setPgFontWeight,
      activeScheme: S_pagination, isDark: isDarkPagination,
    },
    modal: {
      schemeKey: modalSchemeKey, setSchemeKey: setModalSchemeKey,
      themeMode: modalThemeMode, setThemeMode: setModalThemeMode,
      radius: modalRadius, setRadius: setModalRadius,
      shadow: modalShadow, setShadow: setModalShadow,
      fontKey: modalFontKey, setFontKey: setModalFontKey,
      fontWeight: modalFontWeight, setFontWeight: setModalFontWeight,
      activeScheme: S_modal, isDark: isDarkModal,
    },
    typography: {
      schemeKey: typoSchemeKey, setSchemeKey: setTypoSchemeKey,
      themeMode: typoThemeMode, setThemeMode: setTypoThemeMode,
      radius: typoRadius, setRadius: setTypoRadius,
      shadow: typoShadow, setShadow: setTypoShadow,
      fontKey: typoFontKey, setFontKey: setTypoFontKey,
      fontWeight: typoFontWeight, setFontWeight: setTypoFontWeight,
      activeScheme: SCHEMES[typoSchemeKey] || SCHEMES.steel, isDark: typoThemeMode === 'dark',
    },
    button: {
      schemeKey: btnSchemeKey, setSchemeKey: setBtnSchemeKey,
      themeMode: btnThemeMode, setThemeMode: setBtnThemeMode,
      radius: btnRadius, setRadius: setBtnRadius,
      shadow: btnShadow, setShadow: setBtnShadow,
      fontKey: btnFontKey, setFontKey: setBtnFontKey,
      fontWeight: btnFontWeight, setFontWeight: setBtnFontWeight,
      activeScheme: S_btn, isDark: isDarkBtn,
    },
    card: {
      schemeKey: cardSchemeKey, setSchemeKey: setCardSchemeKey,
      themeMode: cardThemeMode, setThemeMode: setCardThemeMode,
      radius: cardRadius, setRadius: setCardRadius,
      shadow: cardShadow, setShadow: setCardShadow,
      fontKey: cardFontKey, setFontKey: setCardFontKey,
      fontWeight: cardFontWeight, setFontWeight: setCardFontWeight,
      activeScheme: S_card, isDark: isDarkCard,
    },
    alert: {
      schemeKey: alertSchemeKey, setSchemeKey: setAlertSchemeKey,
      themeMode: alertThemeMode, setThemeMode: setAlertThemeMode,
      radius: alertRadius, setRadius: setAlertRadius,
      shadow: alertShadow, setShadow: setAlertShadow,
      fontKey: alertFontKey, setFontKey: setAlertFontKey,
      fontWeight: alertFontWeight, setFontWeight: setAlertFontWeight,
      activeScheme: S_alert, isDark: isDarkAlert,
    },
    sidebar: {
      schemeKey: sidebarSchemeKey, setSchemeKey: setSidebarSchemeKey,
      themeMode: sidebarThemeMode, setThemeMode: setSidebarThemeMode,
      radius: sidebarRadius, setRadius: setSidebarRadius,
      shadow: sidebarShadow, setShadow: setSidebarShadow,
      fontKey: sidebarFontKey, setFontKey: setSidebarFontKey,
      fontWeight: sidebarFontWeight, setFontWeight: setSidebarFontWeight,
      activeScheme: S_sidebar, isDark: isDarkSidebar,
    },
    footer: {
      schemeKey: footerSchemeKey, setSchemeKey: setFooterSchemeKey,
      themeMode: footerThemeMode, setThemeMode: setFooterThemeMode,
      radius: footerRadius, setRadius: setFooterRadius,
      shadow: footerShadow, setShadow: setFooterShadow,
      fontKey: footerFontKey, setFontKey: setFooterFontKey,
      fontWeight: footerFontWeight, setFontWeight: setFooterFontWeight,
      activeScheme: S_footer, isDark: isDarkFooter,
    },
  };

  const currentBasic = basicConfigMap[activeTab] || basicConfigMap.table;
  const currentFont = FONTS[currentBasic.fontKey] || FONTS.jakarta;

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const triggerFloatingToast = () => {
    setFloatingToastDemo(true);
    setTimeout(() => setFloatingToastDemo(false), 4500);
  };

  const fallbackCopy = (text) => {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '-9999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (err) {
      console.warn('Fallback copy error:', err);
    }
  };

  const copyToClipboard = (text, label = 'Prompt', sectionKey = '') => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {
          fallbackCopy(text);
        });
      } else {
        fallbackCopy(text);
      }
    } catch (e) {
      fallbackCopy(text);
    }
    if (sectionKey) {
      setCopiedSection(sectionKey);
      setTimeout(() => setCopiedSection(''), 3000);
    }
    showToast(`✓ ${label} Copied to Clipboard! Ready to paste.`);
  };

  // ─── TAILORED PROMPTS PER COMPONENT ────────────────────────────────────────

  // 1. Table Prompt & JSX
  const compiledTablePrompt = useMemo(() => {
    const activeStyleObj = TABLE_STYLES.find(s => s.id === tableStyleChoice) || TABLE_STYLES[0];
    const activeBoldObj = TEXT_BOLD_STYLES.find(b => b.id === tableBoldStyle) || TEXT_BOLD_STYLES[0];
    const scaleDesc = { xs: 'Extra Small (0.68rem)', sm: 'Small (0.72rem)', md: 'Standard (0.78rem)', lg: 'Large (0.86rem)', xl: 'Extra Large (0.94rem)' }[tableFontScale] || 'Standard';
    const weightDesc = { light: 'Light (300)', normal: 'Normal (400)', medium: 'Medium (500)', semibold: 'Semi-Bold (600)', bold: 'Bold (700)', extrabold: 'Extra Bold (800)' }[tableFontWeight] || 'Normal';
    const titleDesc = { normal: 'Normal (500)', bold: 'Bold (700)', extrabold: 'Extra-Bold (800)' }[tableTitleWeight] || 'Bold';
    const titleStyleDesc = { standard: 'Standard Monochrome', gradient: 'Theme Gradient Text', badge: 'Pill Accent Badge', underline: 'Accent Underline' }[tableTitleStyle] || 'Standard';
    const badgeDesc = { soft: 'Soft Tint Pastel Pill', solid: 'Solid Vibrant Badge', outline: 'Outline Minimalist', dot: 'Live Dot Pulse', neon: 'Cyber Neon Glow', gradient: 'Lush Gradient Badge', tag: 'Square Monospace Tag' }[tableBadgeStyle] || 'Soft Tint';
    const codeDesc = activeBoldObj.label;
    const userDesc = { avatar: 'Circular Initial Avatar + Name', 'two-line': 'Name & Role Two-Line', standard: 'Standard Name Text' }[tableUserStyle] || 'Avatar';
    const actionDesc = { dual: 'Two Buttons (View / Manage)', icon: 'Icon Only (👁️ / ✏️)', ghost: 'Ghost Text Links (View ↗)' }[tableActionStyle] || 'Two Buttons';

    return `Please create / update the Data Table component for [${targetModuleName}] according to these custom specifications:

1. 📊 **Component**: Table (./components/Table)
2. 🎭 **Table Style (10 Design Styles)**: tableStyle="${tableStyleChoice}" (${activeStyleObj.label} - ${activeStyleObj.desc})
3. 🎨 **Color Scheme**: ${S_table.name} (Primary: ${S_table.primary}, Category: ${S_table.category})
4. ☀️/🌙 **Theme Mode**: ${isDarkTable ? 'Dark Mode (theme="dark")' : 'Light Mode (theme="light")'}
5. 🔤 **Typography & Bold Styling (14 Rich Styles)**:
   - Font Family: ${F_table.name} (${F_table.family})
   - Bold / Emphasis Style: boldStyle="${tableBoldStyle}" (${activeBoldObj.label} - ${activeBoldObj.desc})
   - Text Scale: fontScale="${tableFontScale}" (${scaleDesc})
   - Data Text Weight: fontWeight="${tableFontWeight}" (${weightDesc})
   - Title Weight: titleWeight="${tableTitleWeight}" (${titleDesc})
   - Title Style: titleStyle="${tableTitleStyle}" (${titleStyleDesc})
   - Header Column Case: headerCase="${tableHeaderCase}" (${tableHeaderCase.toUpperCase()})
6. 🏷️ **Badges & Cell Text Styles**:
   - Status Badge Style: "${tableBadgeStyle}" (${badgeDesc})
   - Asset Code Style: "${tableBoldStyle}" (${codeDesc})
   - Device Type Style: "${tableDeviceStyle}"
   - Network IP Style: "${tableIpStyle}"
   - User Column Style: "${tableUserStyle}" (${userDesc})
   - Row Actions Style: "${tableActionStyle}" (${actionDesc})
7. 🎛️ **Table Appearance & Feature Flags**:
   - Header Background: headerStyle="${tableHeaderBgStyle}"
   - Row Density: density="${tableDensity}"
   - Corner Radius: radius="${tableRadius}"
   - Box Shadow: shadow="${tableShadow}"
   - Grid Borders: bordered={${tableBordered}}
   - Checkbox Selection: selectable={${tableSelectable}}
   - Zebra Striping: zebra={${tableZebra}}
   - Row Hover: hoverable={${tableHoverable}}
   - Instant Search: searchable={${tableSearchable}}
   - Pagination: pagination={${tablePagination}} (pageSize={${tablePageSize}})

Please use the Table component (./components/Table) with the props and cell formatting specified above.`;
  }, [targetModuleName, tableStyleChoice, S_table, isDarkTable, F_table, tableFontScale, tableFontWeight, tableBoldStyle, tableDeviceStyle, tableIpStyle, tableTitleWeight, tableTitleStyle, tableHeaderCase, tableBadgeStyle, tableUserStyle, tableActionStyle, tableHeaderBgStyle, tableDensity, tableRadius, tableShadow, tableBordered, tableSelectable, tableZebra, tableHoverable, tableSearchable, tablePagination, tablePageSize]);

  const compiledTableJsx = useMemo(() => {
    const tableStyleProp = tableStyleChoice !== 'standard' ? `\n  tableStyle="${tableStyleChoice}"` : '';
    const boldStyleProp = tableBoldStyle !== 'solid' ? `\n  boldStyle="${tableBoldStyle}"` : '';
    const fontScaleProp = tableFontScale !== 'md' ? `\n  fontScale="${tableFontScale}"` : '';
    const fontWeightProp = tableFontWeight !== 'normal' ? `\n  fontWeight="${tableFontWeight}"` : '';
    const titleWeightProp = tableTitleWeight !== 'bold' ? `\n  titleWeight="${tableTitleWeight}"` : '';
    const titleStyleProp = tableTitleStyle !== 'standard' ? `\n  titleStyle="${tableTitleStyle}"` : '';
    const headerCaseProp = tableHeaderCase !== 'uppercase' ? `\n  headerCase="${tableHeaderCase}"` : '';

    return `<Table
  title="Global Enterprise IT Device Inventory"
  subtitle="Hardware registration and departmental allocation list"
  columns={columns}
  data={dataList}
  theme="${isDarkTable ? 'dark' : 'light'}"
  scheme="${tableSchemeKey}"${tableStyleProp}${boldStyleProp}
  fontFamily="${F_table.family}"${fontScaleProp}${fontWeightProp}${titleWeightProp}${titleStyleProp}${headerCaseProp}
  headerStyle="${tableHeaderBgStyle}"
  density="${tableDensity}"
  radius="${tableRadius}"
  shadow="${tableShadow}"
  bordered={${tableBordered}}
  selectable={${tableSelectable}}
  zebra={${tableZebra}}
  hoverable={${tableHoverable}}
  searchable={${tableSearchable}}
  pagination={${tablePagination}}
  pageSize={${tablePageSize}}
/>`;
  }, [isDarkTable, tableSchemeKey, tableStyleChoice, tableBoldStyle, F_table.family, tableFontScale, tableFontWeight, tableTitleWeight, tableTitleStyle, tableHeaderCase, tableHeaderBgStyle, tableDensity, tableRadius, tableShadow, tableBordered, tableSelectable, tableZebra, tableHoverable, tableSearchable, tablePagination, tablePageSize]);

  // 2. Pagination Prompt & JSX
  const compiledPaginationPrompt = useMemo(() => {
    return `Please create / update the Pagination component${targetModuleName ? ' for [' + targetModuleName + ']' : ''} with these specifications:
- Component: Pagination (./components/Pagination)
- Pagination Style: paginationStyle="${pgStyle}" (${PAGINATION_STYLES.find(s => s.id === pgStyle)?.label || 'Pills'})
- Color Scheme: ${S_pagination.name} (${S_pagination.primary})
- Theme Mode: ${isDarkPagination ? 'Dark Mode (theme="dark")' : 'Light Mode (theme="light")'}
- Size: size="${pgSize}"
- Corner Radius: radius="${pgRadius}"
- Shadow: shadow="${pgShadow}"
- Total Records: ${pgTotalRecords} (pageSize=${pgPageSize}, totalPages=${pgTotalPages})
- Feature Flags:
  - showRecordInfo: ${pgShowRecordInfo}
  - showPageSizeSelect: ${pgShowPageSizeSelect}
  - showFirstLast: ${pgShowFirstLast}
  - showJumpTo: ${pgShowJumpTo}
  - showNumbers: ${pgShowNumbers}`;
  }, [targetModuleName, pgStyle, S_pagination, isDarkPagination, pgSize, pgRadius, pgShadow, pgTotalRecords, pgPageSize, pgTotalPages, pgShowRecordInfo, pgShowPageSizeSelect, pgShowFirstLast, pgShowJumpTo, pgShowNumbers]);

  const compiledPaginationJsx = useMemo(() => {
    return `<Pagination
  currentPage={currentPage}
  totalPages={${pgTotalPages}}
  totalRecords={${pgTotalRecords}}
  pageSize={${pgPageSize}}
  onPageChange={(page) => setCurrentPage(page)}
  onPageSizeChange={(size) => setPageSize(size)}
  paginationStyle="${pgStyle}"
  scheme="${pgSchemeKey}"
  theme="${isDarkPagination ? 'dark' : 'light'}"
  size="${pgSize}"
  radius="${pgRadius}"
  shadow="${pgShadow}"
  showRecordInfo={${pgShowRecordInfo}}
  showPageSizeSelect={${pgShowPageSizeSelect}}
  showFirstLast={${pgShowFirstLast}}
  showJumpTo={${pgShowJumpTo}}
  showNumbers={${pgShowNumbers}}
/>`;
  }, [pgTotalPages, pgTotalRecords, pgPageSize, pgStyle, pgSchemeKey, isDarkPagination, pgSize, pgRadius, pgShadow, pgShowRecordInfo, pgShowPageSizeSelect, pgShowFirstLast, pgShowJumpTo, pgShowNumbers]);

  // 3. Button Prompt & JSX
  const compiledButtonPrompt = useMemo(() => {
    const iconDesc = btnIconKey !== 'none' ? `Icon "${ICONS_MAP[btnIconKey]}" next to text` : 'No icon';
    return `Please create / update the Button component${targetModuleName ? ' for [' + targetModuleName + ']' : ''} with these specifications:
- Component: Button (./components/Button)
- Variant: "${btnVariant}"
- Size: "${btnSize}" (${btnSize === 'sm' ? 'Compact 30px' : btnSize === 'lg' ? 'Large 40px' : 'Standard 35px'})
- Color Scheme: ${S_btn.name} (${S_btn.primary})
- Theme Mode: ${isDarkBtn ? 'Dark Mode (theme="dark")' : 'Light Mode (theme="light")'}
- Corner Radius: radius="${btnRadius}"
- Shadow: shadow="${btnShadow}"
- Status: ${btnLoading ? 'isLoading={true}' : btnDisabled ? 'disabled={true}' : 'Active'}
- Icon & Text: ${iconDesc}, Text: "${btnText}"`;
  }, [targetModuleName, btnVariant, btnSize, S_btn, isDarkBtn, btnRadius, btnShadow, btnLoading, btnDisabled, btnIconKey, btnText]);

  const compiledButtonJsx = useMemo(() => {
    const iconProp = btnIconKey !== 'none' ? `\n  icon="${ICONS_MAP[btnIconKey]}"` : '';
    const loadingProp = btnLoading ? `\n  isLoading={true}` : '';
    const disabledProp = btnDisabled ? `\n  disabled={true}` : '';
    return `<Button
  variant="${btnVariant}"
  size="${btnSize}"
  scheme="${btnSchemeKey}"
  radius="${btnRadius}"
  shadow="${btnShadow}"
  theme="${isDarkBtn ? 'dark' : 'light'}"${iconProp}${loadingProp}${disabledProp}
>
  ${btnText}
</Button>`;
  }, [btnVariant, btnSize, btnSchemeKey, btnRadius, btnShadow, isDarkBtn, btnIconKey, btnLoading, btnDisabled, btnText]);

  // 4. Card Prompt & JSX
  const compiledCardPrompt = useMemo(() => {
    return `Please create / update the 3-Part Card component${targetModuleName ? ' for [' + targetModuleName + ']' : ''} with these specifications:
- Component: Card (./components/Card)
- Color Scheme: ${S_card.name} (${S_card.primary})
- Theme Mode: ${isDarkCard ? 'Dark Mode (theme="dark")' : 'Light Mode (theme="light")'}
- Card Style: cardStyle="${cardStyle}" (${cardStyle === 'glass' ? 'Glassmorphic 16px blur' : cardStyle === 'elevated' ? 'Elevated Floating' : cardStyle === 'accent-strip' ? 'Top Accent Strip' : cardStyle === 'neon-glow' ? 'Cyber Neon Glow' : 'Flat Clean'})
- Corner Radius: radius="${cardRadius}"
- Box Shadow: shadow="${cardShadow}"
- Size & Padding: size="${cardSize}"
- Header Gradient: ${cardHeaderVibrant ? `Active (${S_card.headerVibrant})` : 'Soft Header'}`;
  }, [targetModuleName, S_card, isDarkCard, cardStyle, cardRadius, cardShadow, cardSize, cardHeaderVibrant]);

  const compiledCardJsx = useMemo(() => {
    return `<Card
  title="IT Officer Computer"
  subtitle="Information Management Unit"
  icon="💻"
  theme="${isDarkCard ? 'dark' : 'light'}"
  scheme="${cardSchemeKey}"
  cardStyle="${cardStyle}"
  radius="${cardRadius}"
  shadow="${cardShadow}"
  size="${cardSize}"${cardHeaderVibrant ? `\n  headerBg="${S_card.headerVibrant}"` : ''}
  footer={
    <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
      <Button size="sm" variant="secondary" theme="${isDarkCard ? 'dark' : 'light'}">Cancel</Button>
      <Button size="sm" variant="primary" theme="${isDarkCard ? 'dark' : 'light'}">Save</Button>
    </div>
  }
>
  <div>Card body content goes here...</div>
</Card>`;
  }, [isDarkCard, cardSchemeKey, cardStyle, cardRadius, cardShadow, cardSize, cardHeaderVibrant, S_card.headerVibrant]);

  // 5. Modal Prompt & JSX
  const compiledModalPrompt = useMemo(() => {
    const modalName = MODAL_CHOICES.find(m => m.id === selectedModalChoice)?.name || 'Option 1';
    return `Please create / update the Modal & Dialog component${targetModuleName ? ' for [' + targetModuleName + ']' : ''} with these specifications:
- Component: Modal (./components/Modal)
- Modal Style: ${modalName} (modalStyle="${selectedModalChoice}")
- Color Scheme: ${S_modal.name} (${S_modal.primary})
- Theme Mode: ${isDarkModal ? 'Dark Mode (theme="dark")' : 'Light Mode (theme="light")'}
- Corner Radius: radius="${modalRadius}"
- Shadow: shadow="${modalShadow}"
- Size: size="${modalSize}"
- Features: Backdrop frosted blur, organized header, '✕' close button, and compact action footer.`;
  }, [targetModuleName, selectedModalChoice, S_modal, isDarkModal, modalRadius, modalShadow, modalSize]);

  const compiledModalJsx = useMemo(() => {
    return `<Modal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
  title="Register IT Device"
  subtitle="New equipment intake form"
  icon="🌟"
  size="${modalSize}"
  theme="${isDarkModal ? 'dark' : 'light'}"
  scheme="${modalSchemeKey}"
  modalStyle="${selectedModalChoice}"
  footer={
    <>
      <Button size="sm" variant="secondary" theme="${isDarkModal ? 'dark' : 'light'}" onClick={() => setIsModalOpen(false)}>Cancel</Button>
      <Button size="sm" variant="primary" theme="${isDarkModal ? 'dark' : 'light'}" onClick={() => handleSave()}>Save</Button>
    </>
  }
>
  <div>Modal form fields go here...</div>
</Modal>`;
  }, [modalSize, isDarkModal, modalSchemeKey, selectedModalChoice]);

  // 6. Alert Prompt & JSX
  const compiledAlertPrompt = useMemo(() => {
    const styleObj = ALERT_STYLES.find(s => s.id === alertStyleChoice) || ALERT_STYLES[0];
    const sizeDesc = { xs: 'Extra Small / Ala-Toast Pill (0.70rem)', sm: 'Small (0.74rem)', md: 'Standard (0.78rem)', lg: 'Spacious Banner (0.86rem)' }[alertSize] || 'Toast';

    return `Please create / update the Alert, Notification Banner & Toast component${targetModuleName ? ' for [' + targetModuleName + ']' : ''} with these specifications:
- Component: Alert (./components/Alert)
- Layout / Style: alertStyle="${alertStyleChoice}" (${styleObj.label} - ${styleObj.desc})
- Banner / Toast Size: size="${alertSize}" (${sizeDesc})
- Variant: variant="${alertVariant}"
- Color Scheme: ${S_alert.name} (${S_alert.primary})
- Theme Mode: ${isDarkAlert ? 'Dark Mode (theme="dark")' : 'Light Mode (theme="light")'}
- Corner Radius: radius="${alertRadius}"
- Shadow: shadow="${alertShadow}"
- Dismissible: dismissible={${alertDismissible}}
- Title: "${alertTitle}"
- Message: "${alertMessage}"`;
  }, [targetModuleName, alertStyleChoice, alertSize, alertVariant, S_alert, isDarkAlert, alertRadius, alertShadow, alertDismissible, alertTitle, alertMessage]);

  const compiledAlertJsx = useMemo(() => {
    const sizeProp = alertSize !== 'md' ? `\n  size="${alertSize}"` : '';
    const styleProp = alertStyleChoice !== 'soft' ? `\n  alertStyle="${alertStyleChoice}"` : '';

    return `<Alert
  variant="${alertVariant}"${sizeProp}${styleProp}
  title="${alertTitle}"
  dismissible={${alertDismissible}}
  theme="${isDarkAlert ? 'dark' : 'light'}"
  scheme="${alertSchemeKey}"
  radius="${alertRadius}"
  shadow="${alertShadow}"
>
  ${alertMessage}
</Alert>`;
  }, [alertVariant, alertSize, alertStyleChoice, alertTitle, alertDismissible, isDarkAlert, alertSchemeKey, alertRadius, alertShadow, alertMessage]);

  // 7. Sidebar Prompt & JSX
  const compiledSidebarPrompt = useMemo(() => {
    return `Please create / update the Sidebar Navigation component${targetModuleName ? ' for [' + targetModuleName + ']' : ''}:
- Component: Sidebar (./components/Sidebar)
- Color Scheme: ${S_sidebar.name} (${S_sidebar.primary})
- Theme Mode: ${isDarkSidebar ? 'Dark Mode (theme="dark")' : 'Light Mode (theme="light")'}
- Features: Compact collapse toggle, badge counters, active indicator line (${S_sidebar.primary}), and bottom user profile card.`;
  }, [targetModuleName, S_sidebar, isDarkSidebar]);

  const compiledSidebarJsx = useMemo(() => {
    return `<Sidebar
  scheme="${sidebarSchemeKey}"
  theme="${isDarkSidebar ? 'dark' : 'light'}"
/>`;
  }, [sidebarSchemeKey, isDarkSidebar]);

  // 8. Footer Prompt & JSX
  const compiledFooterPrompt = useMemo(() => {
    return `Please create / update the System Footer component (./components/Footer)${targetModuleName ? ' for [' + targetModuleName + ']' : ''}:
- Color Scheme: ${S_footer.name} (${S_footer.primary})
- Theme Mode: ${isDarkFooter ? 'Dark Mode (theme="dark")' : 'Light Mode (theme="light")'}`;
  }, [targetModuleName, S_footer, isDarkFooter]);

  const compiledFooterJsx = useMemo(() => {
    return `<Footer
  scheme="${footerSchemeKey}"
  theme="${isDarkFooter ? 'dark' : 'light'}"
/>`;
  }, [footerSchemeKey, isDarkFooter]);

  // Active compiled prompts for the active tab
  const currentPrompt = activeTab === 'table' ? compiledTablePrompt
    : activeTab === 'pagination' ? compiledPaginationPrompt
    : activeTab === 'modal' ? compiledModalPrompt
    : activeTab === 'typography' ? compiledTablePrompt
    : activeTab === 'button' ? compiledButtonPrompt
    : activeTab === 'card' ? compiledCardPrompt
    : activeTab === 'alert' ? compiledAlertPrompt
    : activeTab === 'sidebar' ? compiledSidebarPrompt
    : compiledFooterPrompt;

  const currentJsx = activeTab === 'table' ? compiledTableJsx
    : activeTab === 'pagination' ? compiledPaginationJsx
    : activeTab === 'modal' ? compiledModalJsx
    : activeTab === 'typography' ? compiledTableJsx
    : activeTab === 'button' ? compiledButtonJsx
    : activeTab === 'card' ? compiledCardJsx
    : activeTab === 'alert' ? compiledAlertJsx
    : activeTab === 'sidebar' ? compiledSidebarJsx
    : compiledFooterJsx;

  const tableColumns = [
    {
      header: 'Asset Code',
      accessor: 'code',
      isTitle: true,
      render: (val) => formatTextStyle(val, tableBoldStyle, S_table, isDarkTable)
    },
    {
      header: 'Device Type',
      accessor: 'type',
      render: (val) => formatTextStyle(val, tableBoldStyle, S_table, isDarkTable)
    },
    { 
      header: 'Dept / Location', 
      accessor: 'dept',
      render: (val) => formatTextStyle(val, tableBoldStyle, S_table, isDarkTable)
    },
    {
      header: 'Network IP',
      accessor: 'ip',
      render: (val) => formatTextStyle(val, tableBoldStyle, S_table, isDarkTable)
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (val) => {
        const isOk = val === 'Active';
        const isWarn = val === 'Warning';

        if (tableBadgeStyle === 'solid') {
          return (
            <span
              style={{
                padding: '3px 9px',
                borderRadius: '20px',
                fontSize: '0.66rem',
                fontWeight: '700',
                background: isOk ? '#059669' : (isWarn ? '#D97706' : '#DC2626'),
                color: '#FFFFFF',
                boxShadow: isOk ? '0 2px 6px rgba(5, 150, 105, 0.3)' : '0 2px 6px rgba(220, 38, 38, 0.3)',
              }}
            >
              {val}
            </span>
          );
        }

        if (tableBadgeStyle === 'outline') {
          return (
            <span
              style={{
                padding: '2px 8px',
                borderRadius: '20px',
                fontSize: '0.66rem',
                fontWeight: '700',
                background: 'transparent',
                color: isOk ? '#059669' : (isWarn ? '#D97706' : '#DC2626'),
                border: isOk ? '1.5px solid #059669' : (isWarn ? '1.5px solid #D97706' : '1.5px solid #DC2626'),
              }}
            >
              {val}
            </span>
          );
        }

        if (tableBadgeStyle === 'dot') {
          return (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '2px 8px',
                borderRadius: '20px',
                background: isDarkTable ? 'rgba(255,255,255,0.04)' : '#F8FAFC',
                border: isDarkTable ? '1px solid rgba(255,255,255,0.08)' : '1px solid #E2E8F0',
                fontSize: '0.68rem',
                fontWeight: '600',
                color: isOk ? '#059669' : (isWarn ? '#D97706' : '#DC2626'),
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: isOk ? '#10B981' : (isWarn ? '#F59E0B' : '#EF4444'),
                  boxShadow: isOk ? '0 0 6px #10B981' : 'none',
                }}
              />
              {val}
            </span>
          );
        }

        if (tableBadgeStyle === 'neon') {
          const neonColor = isOk ? '#34D399' : (isWarn ? '#FBBF24' : '#F87171');
          return (
            <span
              style={{
                padding: '2px 9px',
                borderRadius: '6px',
                background: '#0B0F17',
                color: neonColor,
                border: `1px solid ${neonColor}`,
                boxShadow: `0 0 10px ${neonColor}44`,
                fontSize: '0.66rem',
                fontWeight: '700',
                letterSpacing: '0.04em',
              }}
            >
              {val}
            </span>
          );
        }

        if (tableBadgeStyle === 'gradient') {
          return (
            <span
              style={{
                padding: '2px 9px',
                borderRadius: '20px',
                background: isOk
                  ? 'linear-gradient(135deg, #059669, #10B981)'
                  : (isWarn ? 'linear-gradient(135deg, #D97706, #F59E0B)' : 'linear-gradient(135deg, #DC2626, #EF4444)'),
                color: '#FFFFFF',
                fontSize: '0.66rem',
                fontWeight: '700',
                boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
              }}
            >
              {val}
            </span>
          );
        }

        // Default 'soft' tint pill
        return (
          <span
            style={{
              padding: '2px 8px',
              borderRadius: '20px',
              fontSize: '0.66rem',
              fontWeight: '600',
              background: isOk ? 'rgba(16, 185, 129, 0.12)' : (isWarn ? 'rgba(245, 158, 11, 0.12)' : 'rgba(239, 68, 68, 0.12)'),
              color: isOk ? '#059669' : (isWarn ? '#D97706' : '#DC2626'),
              border: `1px solid ${isOk ? 'rgba(16, 185, 129, 0.25)' : (isWarn ? 'rgba(245, 158, 11, 0.25)' : 'rgba(239, 68, 68, 0.25)')}`,
            }}
          >
            {val}
          </span>
        );
      }
    },
    {
      header: 'Assigned User',
      accessor: 'user',
      render: (val, row) => {
        if (tableUserStyle === 'avatar') {
          return (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: S_table.badgeMain.bg,
                  color: S_table.primary,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.62rem',
                  fontWeight: '700',
                  border: `1px solid ${S_table.primary}44`,
                  flexShrink: 0,
                }}
              >
                {row?.initials || 'US'}
              </span>
              <span style={{ fontWeight: '600' }}>{val}</span>
            </div>
          );
        }

        return <span style={{ fontWeight: '600' }}>{val}</span>;
      }
    },
    { header: 'Last Updated', accessor: 'lastSeen', render: (val) => formatTextStyle(val, tableBoldStyle, S_table, isDarkTable) },
    {
      header: 'Actions',
      accessor: 'code',
      align: 'right',
      render: () => {
        if (tableActionStyle === 'icon') {
          return (
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', fontSize: '1rem' }}>
              <span title="Edit" style={{ cursor: 'pointer', opacity: 0.7, transition: 'opacity 0.2s' }} onClick={() => setActiveModal('choice-1-glass')} onMouseEnter={e => e.target.style.opacity=1} onMouseLeave={e => e.target.style.opacity=0.7}>✏️</span>
              <span title="Delete" style={{ cursor: 'pointer', opacity: 0.7, transition: 'opacity 0.2s' }} onClick={() => setActiveModal('choice-2-elevated')} onMouseEnter={e => e.target.style.opacity=1} onMouseLeave={e => e.target.style.opacity=0.7}>🗑️</span>
              <span title="Close" style={{ cursor: 'pointer', opacity: 0.7, transition: 'opacity 0.2s' }} onClick={() => setActiveModal('choice-3-modal')} onMouseEnter={e => e.target.style.opacity=1} onMouseLeave={e => e.target.style.opacity=0.7}>✖️</span>
            </div>
          );
        } else if (tableActionStyle === 'badge') {
          return (
            <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
              <span onClick={() => setActiveModal('choice-1-glass')} style={{ padding: '2px 8px', borderRadius: '12px', border: `1px solid ${isDarkTable ? 'rgba(255,255,255,0.1)' : '#E2E8F0'}`, fontSize: '0.64rem', cursor: 'pointer' }}>View</span>
              <span onClick={() => setActiveModal('choice-2-elevated')} style={{ padding: '2px 8px', borderRadius: '12px', background: S_table.badgeMain.bg, color: S_table.primary, fontSize: '0.64rem', fontWeight: '700', cursor: 'pointer' }}>Manage</span>
            </div>
          );
        } else if (tableActionStyle === 'ellipsis') {
          return (
            <div style={{ display: 'flex', justifyContent: 'flex-end', paddingRight: '8px' }}>
              <span onClick={() => setActiveModal('choice-2-elevated')} style={{ cursor: 'pointer', fontWeight: 'bold', fontSize: '1.2rem', lineHeight: 1 }}>⋮</span>
            </div>
          );
        }
        return (
          <div style={{ display: 'flex', gap: '4px', justifyContent: 'flex-end' }}>
            <Button size="sm" variant="secondary" theme={isDarkTable ? 'dark' : 'light'} onClick={() => setActiveModal('choice-1-glass')}>
              View
            </Button>
            <Button size="sm" variant="primary" theme={isDarkTable ? 'dark' : 'light'} onClick={() => setActiveModal('choice-2-elevated')}>
              Manage
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#F8FAFC',
        fontFamily: currentFont.family,
        color: '#0F172A',
        fontSize: '0.82rem',
        lineHeight: 1.5,
        paddingBottom: '90px',
        boxSizing: 'border-box',
      }}
    >
      {/* ── Floating Toast Message (Standard Studio Toast) ── */}
      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: 999999,
            background: '#0F172A',
            color: '#FFFFFF',
            padding: '12px 18px',
            borderRadius: '10px',
            boxShadow: '0 12px 35px rgba(0,0,0,0.35)',
            fontSize: '0.80rem',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            border: `1.5px solid ${currentBasic.activeScheme.primary}`,
          }}
        >
          <span>📋</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ── Real Corner Floating Toast Demo (Spawned via Alert Trigger) ── */}
      {floatingToastDemo && (
        <div
          style={{
            position: 'fixed',
            top: '75px',
            right: '20px',
            zIndex: 999998,
            maxWidth: '380px',
            animation: 'fadeIn 0.2s ease',
          }}
        >
          <Alert
            key={alertAnimKey}
            variant={alertVariant}
            size={alertSize}
            alertStyle={alertStyleChoice}
            title={alertTitle}
            dismissible={true}
            onDismiss={() => setFloatingToastDemo(false)}
            theme={isDarkAlert ? 'dark' : 'light'}
            scheme={alertSchemeKey}
            radius={alertRadius}
            shadow="floating"
            animation={alertAnimation}
            fontFamily={FONTS[alertFontKey]?.family}
          >
            {alertMessage}
          </Alert>
        </div>
      )}

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '20px 20px', boxSizing: 'border-box' }}>

        {/* ══ HEADER TITLE (CLEAN BRANDING) ════════════════════════════════ */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: currentBasic.activeScheme.headerVibrant,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.25rem',
                color: '#FFF',
                flexShrink: 0,
              }}
            >
              🏢
            </span>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <h1 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '700', letterSpacing: '-0.015em' }}>
                  EMS Single-Page Component Studio & Live Workbench
                </h1>
                <span style={{ fontSize: '0.64rem', fontWeight: '700', padding: '2px 7px', borderRadius: '4px', background: currentBasic.activeScheme.badgeMain.bg, color: currentBasic.activeScheme.primary, border: currentBasic.activeScheme.badgeMain.border }}>
                  v3.2 Toast & Banner Alert
                </span>
              </div>
              <p style={{ margin: '2px 0 0', fontSize: '0.72rem', color: '#64748B' }}>
                <strong>Top:</strong> Pure Live Preview Canvas · <strong>Bottom:</strong> All customizer options, actions, and prompts in one consolidated control panel.
              </p>
            </div>
          </div>
        </div>

        {/* ══ COMPONENT SELECTOR TAB PILLS (ALL 9 COMPONENTS) ══════════════ */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            flexWrap: 'wrap',
            paddingBottom: '10px',
            marginBottom: '16px',
            borderBottom: '1px solid #E2E8F0',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', flex: 1 }}>
            {[
              { id: 'table', label: '📊 Table', desc: '10 Styles & 14 Bold' },
              { id: 'pagination', label: '🔢 Pagination', desc: '6 Styles & Controls' },
              { id: 'modal', label: '🫧 Modal & Dialog', desc: '5 Morphing Styles' },
              { id: 'typography', label: '🔤 Typography & Bold', desc: '14 Text Styles' },
              { id: 'button', label: '🔘 Button', desc: 'Variants & Sizes' },
              { id: 'card', label: '🃏 3-Part Card', desc: 'Card Structure' },
              { id: 'alert', label: '⚠️ Alert & Toast', desc: 'Toast & Banners' },
              { id: 'sidebar', label: '📑 Sidebar', desc: 'Navigation' },
              { id: 'footer', label: '🧭 System Footer', desc: 'Page Footer' },
            ].map(tab => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '8px',
                    border: isActive ? `1.5px solid ${currentBasic.activeScheme.primary}` : '1px solid #E2E8F0',
                    background: isActive ? '#E6F7F2' : '#FFFFFF',
                    color: isActive ? currentBasic.activeScheme.primary : '#475569',
                    fontSize: '0.74rem',
                    fontWeight: isActive ? '700' : '500',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    boxShadow: isActive ? '0 2px 8px rgba(15, 118, 110, 0.14)' : '0 1px 2px rgba(0,0,0,0.02)',
                    transition: 'all 0.15s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '1px',
                  }}
                >
                  <span style={{ fontSize: '0.74rem', fontWeight: isActive ? '700' : '600' }}>{tab.label}</span>
                  <span style={{ fontSize: '0.58rem', color: isActive ? currentBasic.activeScheme.primary : '#94A3B8' }}>{tab.desc}</span>
                </button>
              );
            })}
          </div>

          {/* Quick Collapse Customizer Toggle at Tab Bar */}
          <button
            type="button"
            onClick={() => setIsCustomizerOpen(p => !p)}
            style={{
              padding: '7px 12px',
              borderRadius: '7px',
              border: isCustomizerOpen ? '1px solid #CBD5E1' : `1.5px solid ${currentBasic.activeScheme.primary}`,
              background: isCustomizerOpen ? '#FFFFFF' : '#E6F7F2',
              color: isCustomizerOpen ? '#334155' : currentBasic.activeScheme.primary,
              fontSize: '0.72rem',
              fontWeight: '700',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
              flexShrink: 0,
            }}
          >
            {isCustomizerOpen ? '📁 Collapse Customizer' : '📂 Open Customizer'}
          </button>
        </div>

        {/* ══════════════════════════════════════════════════════════════════
            🌟 TOP AREA: PURE LIVE PREVIEW CANVAS (UNCLUTTERED VISUAL STAGE)
        ══════════════════════════════════════════════════════════════════ */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '14px',
            border: '1px solid #E2E8F0',
            padding: '16px 18px',
            marginBottom: '16px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
            boxSizing: 'border-box',
          }}
        >
          {/* Top Live Preview Banner */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '10px',
              paddingBottom: '12px',
              marginBottom: '14px',
              borderBottom: '1px solid #F1F5F9',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.70rem', fontWeight: '800', color: currentBasic.activeScheme.primary, background: currentBasic.activeScheme.badgeMain.bg, padding: '2px 8px', borderRadius: '5px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                🌟 Live Preview Stage
              </span>
              <span style={{ fontSize: '0.86rem', fontWeight: '700', color: '#0F172A' }}>
                {activeTab === 'table' && '📊 Data Table Component'}
                {activeTab === 'pagination' && '🔢 Pagination Component'}
                {activeTab === 'modal' && '🫧 Modal & Dialog Component'}
                {activeTab === 'typography' && '🔤 Typography & 14 Text Bold Styles'}
                {activeTab === 'button' && '🔘 Button Component'}
                {activeTab === 'card' && '🃏 3-Part Card Component'}
                {activeTab === 'alert' && '⚠️ Alert, Notification Banner & Toast Component'}
                {activeTab === 'sidebar' && '📑 Sidebar Navigation Component'}
                {activeTab === 'footer' && '🧭 System Footer Component'}
              </span>

              {/* Status Chips */}
              <span style={{ fontSize: '0.64rem', fontWeight: '700', padding: '2px 6px', borderRadius: '4px', background: '#F1F5F9', color: '#475569' }}>
                {activeTab === 'table' && `Scheme: ${S_table.name} · ${isDarkTable ? 'Dark' : 'Light'} · Style: ${tableStyleChoice.toUpperCase()} · Code: ${tableBoldStyle.toUpperCase()}`}
                {activeTab === 'pagination' && `Scheme: ${S_pagination.name} · ${isDarkPagination ? 'Dark' : 'Light'} · Style: ${pgStyle.toUpperCase()} · Page: ${pgCurrentPage}/${pgTotalPages}`}
                {activeTab === 'modal' && `Scheme: ${S_modal.name} · ${isDarkModal ? 'Dark' : 'Light'} · Style: ${selectedModalChoice.toUpperCase()} · Size: ${modalSize.toUpperCase()}`}
                {activeTab === 'typography' && `Scheme: ${SCHEMES[typoSchemeKey]?.name || 'Graphite Steel'} · ${typoThemeMode === 'dark' ? 'Dark' : 'Light'} · Font: ${FONTS[typoFontKey]?.name}`}
                {activeTab === 'button' && `Scheme: ${S_btn.name} · ${isDarkBtn ? 'Dark' : 'Light'} · Variant: ${btnVariant.toUpperCase()} · Radius: ${btnRadius}`}
                {activeTab === 'card' && `Scheme: ${S_card.name} · ${isDarkCard ? 'Dark' : 'Light'} · Style: ${cardStyle.toUpperCase()}`}
                {activeTab === 'alert' && `Scheme: ${S_alert.name} · ${isDarkAlert ? 'Dark' : 'Light'} · Style: ${alertStyleChoice.toUpperCase()} · Size: ${alertSize.toUpperCase()} · Variant: ${alertVariant.toUpperCase()}`}
                {activeTab === 'sidebar' && `Scheme: ${S_sidebar.name} · ${isDarkSidebar ? 'Dark' : 'Light'}`}
                {activeTab === 'footer' && `Scheme: ${S_footer.name} · ${isDarkFooter ? 'Dark' : 'Light'}`}
              </span>
            </div>

            <span style={{ fontSize: '0.66rem', color: '#64748B', fontWeight: '600' }}>
              ⚡ Real-time preview synced with customizer drawer below
            </span>
          </div>

          {/* ── LIVE PREVIEW VIEWPORT (TOP CANVAS CONTENT) ── */}
          <div style={{ minHeight: '220px' }}>
            {/* 1. TABLE LIVE PREVIEW */}
            {activeTab === 'table' && (
              <Table
                title="Global Enterprise IT Device Inventory"
                subtitle="Hardware registration and departmental allocation list"
                columns={tableColumns}
                data={SAMPLE_TABLE_DATA}
                theme={isDarkTable ? 'dark' : 'light'}
                scheme={tableSchemeKey}
                tableStyle={tableStyleChoice}
                boldStyle={tableBoldStyle}
                fontFamily={F_table.family}
                fontScale={tableFontScale}
                fontWeight={tableFontWeight}
                titleWeight={tableTitleWeight}
                titleStyle={tableTitleStyle}
                headerCase={tableHeaderCase}
                headerStyle={tableHeaderBgStyle}
                headerBg={tableHeaderBgStyle === 'custom' ? customHeaderBg : undefined}
                density={tableDensity}
                radius={tableRadius}
                shadow={tableShadow}
                bordered={tableBordered}
                selectable={tableSelectable}
                zebra={tableZebra}
                hoverable={tableHoverable}
                searchable={tableSearchable}
                pagination={tablePagination}
                pageSize={tablePageSize}
                actions={
                  <Button size="sm" variant="primary" theme={isDarkTable ? 'dark' : 'light'} onClick={() => setActiveModal('choice-1-glass')}>
                    + Add Device
                  </Button>
                }
              />
            )}

            {/* 2. PAGINATION LIVE PREVIEW */}
            {activeTab === 'pagination' && (
              <div
                style={{
                  background: isDarkPagination ? '#0F172A' : '#F8FAFC',
                  borderRadius: '12px',
                  border: isDarkPagination ? '1px solid rgba(255,255,255,0.08)' : '1px solid #E2E8F0',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px',
                  boxSizing: 'border-box',
                }}
              >
                {/* Simulated Data Records Header */}
                <div
                  style={{
                    background: isDarkPagination ? '#1E293B' : '#FFFFFF',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    border: isDarkPagination ? '1px solid rgba(255,255,255,0.08)' : '1px solid #CBD5E1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '1.1rem' }}>📋</span>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '0.82rem', color: isDarkPagination ? '#F8FAFC' : '#0F172A' }}>
                        Simulated Patient Admission Logs ({pgTotalRecords} Total Records)
                      </div>
                      <div style={{ fontSize: '0.68rem', color: isDarkPagination ? '#94A3B8' : '#64748B' }}>
                        Viewing Page <strong>{pgCurrentPage}</strong> of <strong>{pgTotalPages}</strong> (Records {(pgCurrentPage - 1) * pgPageSize + 1} to {Math.min(pgTotalRecords, pgCurrentPage * pgPageSize)})
                      </div>
                    </div>
                  </div>

                  <span style={{ fontSize: '0.66rem', fontWeight: '700', padding: '3px 8px', borderRadius: '4px', background: S_pagination.badgeBg, color: S_pagination.primary }}>
                    Style: {pgStyle.toUpperCase()}
                  </span>
                </div>

                {/* The Live Pagination Component */}
                <Pagination
                  currentPage={pgCurrentPage}
                  totalPages={pgTotalPages}
                  totalRecords={pgTotalRecords}
                  pageSize={pgPageSize}
                  onPageChange={(page) => {
                    setPgCurrentPage(page);
                    showToast(`Navigated to Page ${page}`);
                  }}
                  onPageSizeChange={(size) => {
                    setPgPageSize(size);
                    const newTotalPages = Math.ceil(pgTotalRecords / size);
                    setPgTotalPages(newTotalPages);
                    setPgCurrentPage(1);
                    showToast(`Page size set to ${size} records per page`);
                  }}
                  paginationStyle={pgStyle}
                  scheme={pgSchemeKey}
                  theme={isDarkPagination ? 'dark' : 'light'}
                  size={pgSize}
                  radius={pgRadius}
                  shadow={pgShadow}
                  fontFamily={FONTS[pgFontKey]?.family}
                  fontWeight={pgFontWeight}
                  showRecordInfo={pgShowRecordInfo}
                  showPageSizeSelect={pgShowPageSizeSelect}
                  showFirstLast={pgShowFirstLast}
                  showJumpTo={pgShowJumpTo}
                  showNumbers={pgShowNumbers}
                />
              </div>
            )}

            {/* 3. MODAL LIVE PREVIEW */}
            {activeTab === 'modal' && (
              <div
                style={{
                  background: isDarkModal ? '#0B0F17' : '#F1F5F9',
                  borderRadius: '12px',
                  border: isDarkModal ? '1px solid rgba(255,255,255,0.08)' : '1px solid #E2E8F0',
                  padding: '24px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: '340px',
                  boxSizing: 'border-box',
                }}
              >
                {/* The Simulated Live Open Modal Box */}
                {(() => {
                  const widthMap = { sm: '380px', md: '480px', lg: '640px', xl: '760px' };
                  const isNeon = selectedModalChoice === 'neon';
                  const isSheet = selectedModalChoice === 'sheet';
                  const isGlass = selectedModalChoice === 'glass';
                  const isElevated = selectedModalChoice === 'elevated';
                  const isMinimal = selectedModalChoice === 'minimal';

                  const modalRadiusVal = modalRadius === 'sharp' ? '4px' : modalRadius === 'subtle' ? '8px' : modalRadius === 'curved' ? '18px' : '28px';
                  const modalBg = isNeon
                    ? 'rgba(11, 15, 23, 0.96)'
                    : isGlass
                    ? (isDarkModal ? 'rgba(30, 41, 59, 0.85)' : 'rgba(255, 255, 255, 0.92)')
                    : isElevated
                    ? (isDarkModal ? '#1E293B' : '#FFFFFF')
                    : isSheet
                    ? (isDarkModal ? '#131B2A' : '#FFFFFF')
                    : (isDarkModal ? '#0F172A' : '#FFFFFF');

                  const modalBorder = isNeon
                    ? '1.5px solid rgba(56, 189, 248, 0.55)'
                    : isGlass
                    ? (isDarkModal ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid rgba(255, 255, 255, 0.85)')
                    : isMinimal
                    ? (isDarkModal ? '1px solid #334155' : '1px solid #CBD5E1')
                    : isDarkModal ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0, 0, 0, 0.08)';

                  const modalShadowVal = modalShadow === 'none'
                    ? 'none'
                    : modalShadow === 'soft'
                    ? (isDarkModal ? '0 4px 20px rgba(0,0,0,0.5)' : '0 4px 16px rgba(15, 23, 42, 0.08)')
                    : modalShadow === 'floating'
                    ? (isDarkModal ? '0 25px 60px rgba(0,0,0,0.7)' : '0 20px 45px rgba(15, 23, 42, 0.18)')
                    : '0 0 35px rgba(56, 189, 248, 0.4), 0 20px 40px rgba(0,0,0,0.8)';

                  const headerBgColor = isDarkModal || isNeon
                    ? S_modal.headerVibrant
                    : S_modal.badgeMain.bg;

                  const headerTextColor = isDarkModal || isNeon ? '#FFFFFF' : S_modal.primary;

                  return (
                    <div
                      style={{
                        width: '100%',
                        maxWidth: widthMap[modalSize] || '480px',
                        borderRadius: modalRadiusVal,
                        background: modalBg,
                        border: modalBorder,
                        boxShadow: modalShadowVal,
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        boxSizing: 'border-box',
                        transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    >
                      {(isSheet || selectedModalChoice === 'sheet') && (
                        <div style={{ height: '5px', background: S_modal.headerVibrant, width: '100%' }} />
                      )}

                      <div
                        style={{
                          padding: '14px 18px',
                          background: headerBgColor,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          borderBottom: isDarkModal ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.06)',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <span
                            style={{
                              width: '30px',
                              height: '30px',
                              borderRadius: '8px',
                              background: isDarkModal || isNeon ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.85)',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '0.95rem',
                              color: headerTextColor,
                              border: isDarkModal || isNeon ? '1px solid rgba(255,255,255,0.25)' : '1px solid rgba(0,0,0,0.06)',
                              flexShrink: 0,
                            }}
                          >
                            💻
                          </span>
                          <div>
                            <h3 style={{ margin: 0, fontSize: '0.88rem', fontWeight: '700', color: headerTextColor, letterSpacing: '-0.01em' }}>
                              Global Enterprise IT Intake
                            </h3>
                            <p style={{ margin: '2px 0 0', fontSize: '0.68rem', color: headerTextColor, opacity: 0.85 }}>
                              Departmental & hardware registration form
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => showToast('Modal close button clicked.')}
                          style={{
                            background: isDarkModal || isNeon ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.8)',
                            border: 'none',
                            borderRadius: '6px',
                            width: '24px',
                            height: '24px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: headerTextColor,
                            cursor: 'pointer',
                            fontSize: '0.72rem',
                            fontWeight: '700',
                            flexShrink: 0,
                          }}
                        >
                          ✕
                        </button>
                      </div>

                      <div
                        style={{
                          padding: '14px 18px',
                          color: isDarkModal || isNeon ? '#F8FAFC' : '#0F172A',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '10px',
                          fontSize: '0.76rem',
                          boxSizing: 'border-box',
                        }}
                      >
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
                          <div style={{ minWidth: 0 }}>
                            <label style={{ display: 'block', fontSize: '0.64rem', fontWeight: '700', color: isDarkModal || isNeon ? '#94A3B8' : '#64748B', marginBottom: '3px' }}>
                              ASSET CODE / SERIAL NO:
                            </label>
                            <input
                              type="text"
                              defaultValue="ENT-PC-001"
                              style={{
                                width: '100%',
                                padding: '6px 8px',
                                borderRadius: '5px',
                                border: isDarkModal || isNeon ? '1px solid #334155' : '1px solid #CBD5E1',
                                background: isDarkModal || isNeon ? '#0B0F17' : '#FFFFFF',
                                color: isDarkModal || isNeon ? '#F8FAFC' : '#0F172A',
                                fontSize: '0.76rem',
                                fontWeight: '600',
                                outline: 'none',
                                boxSizing: 'border-box',
                              }}
                            />
                          </div>
                          <div style={{ minWidth: 0 }}>
                            <label style={{ display: 'block', fontSize: '0.64rem', fontWeight: '700', color: isDarkModal || isNeon ? '#94A3B8' : '#64748B', marginBottom: '3px' }}>
                              LOCATION / PLACEMENT:
                            </label>
                            <input
                              type="text"
                              defaultValue="Dept 1 (Male) - Nurses Station"
                              style={{
                                width: '100%',
                                padding: '6px 8px',
                                borderRadius: '5px',
                                border: isDarkModal || isNeon ? '1px solid #334155' : '1px solid #CBD5E1',
                                background: isDarkModal || isNeon ? '#0B0F17' : '#FFFFFF',
                                color: isDarkModal || isNeon ? '#F8FAFC' : '#0F172A',
                                fontSize: '0.76rem',
                                outline: 'none',
                                boxSizing: 'border-box',
                              }}
                            />
                          </div>
                        </div>

                        <div style={{ minWidth: 0 }}>
                          <label style={{ display: 'block', fontSize: '0.64rem', fontWeight: '700', color: isDarkModal || isNeon ? '#94A3B8' : '#64748B', marginBottom: '3px' }}>
                            IT TECHNICAL NOTES:
                          </label>
                          <textarea
                            rows={2}
                            defaultValue="Device tested in operational condition, connected to Enterprise Core LAN."
                            style={{
                              width: '100%',
                              padding: '6px 8px',
                              borderRadius: '5px',
                              border: isDarkModal || isNeon ? '1px solid #334155' : '1px solid #CBD5E1',
                              background: isDarkModal || isNeon ? '#0B0F17' : '#FFFFFF',
                              color: isDarkModal || isNeon ? '#F8FAFC' : '#0F172A',
                              fontSize: '0.74rem',
                              resize: 'none',
                              outline: 'none',
                              boxSizing: 'border-box',
                            }}
                          />
                        </div>
                      </div>

                      <div
                        style={{
                          padding: '12px 18px',
                          borderTop: isDarkModal || isNeon ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.06)',
                          background: isDarkModal || isNeon ? 'rgba(15,23,42,0.4)' : '#F8FAFC',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'flex-end',
                          gap: '8px',
                        }}
                      >
                        <Button
                          size="sm"
                          variant="secondary"
                          theme={isDarkModal ? 'dark' : 'light'}
                          onClick={() => showToast('Cancel dialog action.')}
                        >
                          Cancel
                        </Button>
                        <Button
                          size="sm"
                          variant="primary"
                          theme={isDarkModal ? 'dark' : 'light'}
                          onClick={() => showToast(`✓ Asset registered successfully with ${selectedModalChoice.toUpperCase()} style!`)}
                        >
                          💾 Save Record
                        </Button>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* 4. TYPOGRAPHY SHOWCASE LIVE PREVIEW */}
            {activeTab === 'typography' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px' }}>
                {TEXT_BOLD_STYLES.map((ts, idx) => (
                  <div
                    key={ts.id}
                    style={{
                      background: typoThemeMode === 'dark' ? '#1E293B' : '#FFFFFF',
                      border: tableBoldStyle === ts.id ? `2px solid ${S_table.primary}` : (typoThemeMode === 'dark' ? '1px solid rgba(255,255,255,0.08)' : '1px solid #E2E8F0'),
                      borderRadius: '10px',
                      padding: '12px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '8px',
                      boxShadow: tableBoldStyle === ts.id ? '0 4px 14px rgba(0,0,0,0.06)' : 'none',
                      boxSizing: 'border-box',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span style={{ fontSize: '0.62rem', fontWeight: '700', background: typoThemeMode === 'dark' ? 'rgba(255,255,255,0.1)' : '#F1F5F9', color: typoThemeMode === 'dark' ? '#F8FAFC' : '#475569', padding: '1px 6px', borderRadius: '4px' }}>
                          #{idx + 1} {ts.name}
                        </span>
                        <span style={{ fontSize: '0.58rem', color: '#94A3B8' }}>{ts.tag}</span>
                      </div>
                      <div style={{ padding: '8px', background: typoThemeMode === 'dark' ? '#0F172A' : '#F8FAFC', borderRadius: '6px', minHeight: '36px', display: 'flex', alignItems: 'center' }}>
                        {formatTextStyle(typoCustomText || 'ENT-PC-001', ts.id, SCHEMES[typoSchemeKey]?.primary || S_table.primary, typoThemeMode === 'dark')}
                      </div>
                      <p style={{ margin: '6px 0 0', fontSize: '0.64rem', color: typoThemeMode === 'dark' ? '#94A3B8' : '#64748B' }}>
                        {ts.desc}
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button
                        type="button"
                        onClick={() => {
                          setTableBoldStyle(ts.id);
                          showToast(`"${ts.name}" selected for Asset Code on table!`);
                        }}
                        style={{
                          flex: 1,
                          padding: '4px 8px',
                          borderRadius: '5px',
                          border: '1px solid #CBD5E1',
                          background: tableBoldStyle === ts.id ? S_table.primary : '#FFFFFF',
                          color: tableBoldStyle === ts.id ? '#FFFFFF' : '#334155',
                          fontSize: '0.64rem',
                          fontWeight: '700',
                          cursor: 'pointer',
                        }}
                      >
                        {tableBoldStyle === ts.id ? '✓ Active on Table' : 'Use on Table'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 5. BUTTON LIVE PREVIEW */}
            {activeTab === 'button' && (
              <div
                style={{
                  background: isDarkBtn ? '#0F172A' : '#F8FAFC',
                  padding: '36px 24px',
                  borderRadius: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '14px',
                  minHeight: '200px',
                  border: isDarkBtn ? '1px solid rgba(255,255,255,0.08)' : '1px solid #E2E8F0',
                  boxSizing: 'border-box',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                  <Button
                    variant={btnVariant}
                    size={btnSize}
                    theme={isDarkBtn ? 'dark' : 'light'}
                    scheme={btnSchemeKey}
                    radius={btnRadius}
                    shadow={btnShadow}
                    fontFamily={FONTS[btnFontKey]?.family}
                    fontWeight={btnFontWeight}
                    isLoading={btnLoading}
                    disabled={btnDisabled}
                    icon={btnIconKey !== 'none' ? ICONS_MAP[btnIconKey] : null}
                    onClick={() => showToast(`Button "${btnText}" clicked!`)}
                  >
                    {btnText}
                  </Button>
                </div>
                <span style={{ fontSize: '0.68rem', color: isDarkBtn ? '#94A3B8' : '#64748B', textAlign: 'center' }}>
                  Scheme: <strong>{S_btn.name}</strong> · Variant: <strong>{btnVariant.toUpperCase()}</strong> · Size: <strong>{btnSize.toUpperCase()}</strong> · Radius: <strong>{btnRadius}</strong> · Shadow: <strong>{btnShadow}</strong>
                </span>
              </div>
            )}

            {/* 6. CARD LIVE PREVIEW */}
            {activeTab === 'card' && (
              <div
                style={{
                  background: isDarkCard ? '#0B0F17' : '#F1F5F9',
                  padding: '24px',
                  borderRadius: '12px',
                  border: isDarkCard ? '1px solid rgba(255,255,255,0.08)' : '1px solid #E2E8F0',
                  display: 'flex',
                  justifyContent: 'center',
                  boxSizing: 'border-box',
                }}
              >
                <div style={{ width: '100%', maxWidth: '440px', boxSizing: 'border-box' }}>
                  <Card
                    title="Enterprise IT Unit Inventory"
                    subtitle="Data Center & Infrastructure"
                    icon="💻"
                    theme={isDarkCard ? 'dark' : 'light'}
                    scheme={cardSchemeKey}
                    cardStyle={cardStyle}
                    radius={cardRadius}
                    shadow={cardShadow}
                    size={cardSize}
                    headerBg={cardHeaderVibrant ? S_card.headerVibrant : null}
                    style={{ fontFamily: FONTS[cardFontKey]?.family, fontWeight: cardFontWeight }}
                    footer={
                      <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                        <Button size="sm" variant="secondary" theme={isDarkCard ? 'dark' : 'light'} onClick={() => showToast('Card action cancelled.')}>Cancel</Button>
                        <Button size="sm" variant="primary" theme={isDarkCard ? 'dark' : 'light'} onClick={() => showToast('Record saved!')}>Save</Button>
                      </div>
                    }
                  >
                    <div style={{ fontSize: '0.78rem', color: isDarkCard ? '#cbd5e1' : '#475569', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <div><strong>Device:</strong> Workstation Dell Precision</div>
                      <div><strong>Location:</strong> Pathology Lab & Corporate Departments</div>
                      <div><strong>Status:</strong> Operating Normally (LAN OK)</div>
                    </div>
                  </Card>
                </div>
              </div>
            )}

            {/* 7. ALERT & TOAST LIVE PREVIEW */}
            {activeTab === 'alert' && (
              <div
                style={{
                  background: isDarkAlert ? '#0B0F17' : '#F8FAFC',
                  padding: '28px 20px',
                  borderRadius: '12px',
                  border: isDarkAlert ? '1px solid rgba(255,255,255,0.08)' : '1px solid #E2E8F0',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '16px',
                  boxSizing: 'border-box',
                }}
              >
                <div style={{ width: '100%', maxWidth: alertStyleChoice === 'toast' || alertSize === 'xs' ? '460px' : '720px', boxSizing: 'border-box' }}>
                  <Alert
                    key={alertAnimKey}
                    variant={alertVariant}
                    size={alertSize}
                    alertStyle={alertStyleChoice}
                    title={alertTitle}
                    dismissible={alertDismissible}
                    theme={isDarkAlert ? 'dark' : 'light'}
                    scheme={alertSchemeKey}
                    radius={alertRadius}
                    shadow={alertShadow}
                    animation={alertAnimation}
                    fontFamily={FONTS[alertFontKey]?.family}
                  >
                    {alertMessage}
                  </Alert>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
                  <Button
                    size="sm"
                    variant="primary"
                    theme={isDarkAlert ? 'dark' : 'light'}
                    onClick={triggerFloatingToast}
                  >
                    🚀 Pop Floating Toast (Real Corner Demo)
                  </Button>
                  <span style={{ fontSize: '0.68rem', color: isDarkAlert ? '#94A3B8' : '#64748B' }}>
                    Layout: <strong>{alertStyleChoice.toUpperCase()}</strong> · Size: <strong>{alertSize.toUpperCase()}</strong> · Radius: <strong>{alertRadius}</strong>
                  </span>
                </div>
              </div>
            )}

            {/* 8. SIDEBAR LIVE PREVIEW */}
            {activeTab === 'sidebar' && (
              <div style={{ height: '360px', border: isDarkSidebar ? '1px solid rgba(255,255,255,0.08)' : '1px solid #E2E8F0', borderRadius: sidebarRadius === 'sharp' ? '4px' : sidebarRadius === 'subtle' ? '8px' : sidebarRadius === 'curved' ? '16px' : '24px', overflow: 'hidden', boxShadow: sidebarShadow === 'none' ? 'none' : sidebarShadow === 'soft' ? '0 2px 10px rgba(0,0,0,0.08)' : sidebarShadow === 'floating' ? '0 15px 35px rgba(0,0,0,0.2)' : '0 0 25px rgba(56, 189, 248, 0.25)' }}>
                <Sidebar
                  theme={isDarkSidebar ? 'dark' : 'light'}
                  scheme={sidebarSchemeKey}
                  userName="Mr. Noor Zoolhilmi"
                  userRole="Operations Officer UD54"
                  userInitials="NZ"
                />
              </div>
            )}

            {/* 9. FOOTER LIVE PREVIEW */}
            {activeTab === 'footer' && (
              <div style={{ borderRadius: footerRadius === 'sharp' ? '4px' : footerRadius === 'subtle' ? '8px' : footerRadius === 'curved' ? '16px' : '24px', overflow: 'hidden', boxShadow: footerShadow === 'none' ? 'none' : footerShadow === 'soft' ? '0 2px 8px rgba(0,0,0,0.05)' : footerShadow === 'floating' ? '0 10px 25px rgba(0,0,0,0.15)' : '0 0 20px rgba(56, 189, 248, 0.25)' }}>
                <Footer theme={isDarkFooter ? 'dark' : 'light'} scheme={footerSchemeKey} />
              </div>
            )}
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════════
            🎛️ BOTTOM AREA: ALL OPTIONS & CONTROLS CONSOLIDATED INSIDE DRAWER
        ══════════════════════════════════════════════════════════════════ */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '14px',
            border: '1px solid #E2E8F0',
            padding: '16px 18px',
            marginBottom: '28px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
            boxSizing: 'border-box',
          }}
        >
          {/* Drawer Header & Open/Close Toggle */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '10px',
              cursor: 'pointer',
              userSelect: 'none',
              paddingBottom: isCustomizerOpen ? '12px' : '0',
              marginBottom: isCustomizerOpen ? '14px' : '0',
              borderBottom: isCustomizerOpen ? '1px solid #F1F5F9' : 'none',
            }}
            onClick={() => setIsCustomizerOpen(p => !p)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.88rem', color: currentBasic.activeScheme.primary, fontWeight: '800' }}>
                {isCustomizerOpen ? '▼' : '▶'}
              </span>
              <span style={{ fontSize: '0.70rem', fontWeight: '800', color: currentBasic.activeScheme.primary, background: currentBasic.activeScheme.badgeMain.bg, padding: '2px 8px', borderRadius: '5px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                🎛️ All Options & Controls
              </span>
              <span style={{ fontSize: '0.84rem', fontWeight: '700', color: '#0F172A' }}>
                Customizer for: <span style={{ color: currentBasic.activeScheme.primary }}>{activeTab.toUpperCase()}</span>
              </span>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsCustomizerOpen(p => !p);
              }}
              style={{
                padding: '5px 12px',
                borderRadius: '6px',
                border: '1px solid #CBD5E1',
                background: '#F8FAFC',
                color: '#334155',
                fontSize: '0.72rem',
                fontWeight: '700',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              {isCustomizerOpen ? '📁 Collapse Customizer' : '📂 Open Customizer'}
            </button>
          </div>

          {/* Drawer Body */}
          {isCustomizerOpen && (
            <div>
              {/* ── TOP ACTION BAR (TARGET MODULE, PROMPT, JSX, THEME) ── */}
              <div
                style={{
                  background: '#F1F5F9',
                  borderRadius: '10px',
                  padding: '10px 14px',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '10px',
                  boxSizing: 'border-box',
                }}
              >


                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                  {/* Theme Mode Toggle */}
                  <button
                    type="button"
                    onClick={() => currentBasic.setThemeMode(m => m === 'dark' ? 'light' : 'dark')}
                    style={{
                      padding: '5px 10px',
                      borderRadius: '6px',
                      border: '1px solid #CBD5E1',
                      background: currentBasic.isDark ? '#0F172A' : '#FFFFFF',
                      color: currentBasic.isDark ? '#38BDF8' : '#334155',
                      fontSize: '0.70rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                    }}
                  >
                    {currentBasic.isDark ? '🌙 Dark Mode' : '☀️ Light Mode'}
                  </button>

                  {/* Export Stack Selector (Button Group) */}
                  <div style={{ display: 'flex', gap: '4px', background: '#F8FAFC', padding: '3px', borderRadius: '8px', border: '1px solid #E2E8F0', alignItems: 'center' }}>
                    {[
                      { id: 'react', label: '⚛️ React' },
                      { id: 'tailwind', label: '💨 Tailwind' },
                      { id: 'vanilla', label: '🌐 Vanilla' },
                      { id: 'bootstrap', label: '🅱️ Bootstrap' }
                    ].map(stack => {
                      const isActive = exportStack === stack.id;
                      return (
                        <button
                          key={stack.id}
                          type="button"
                          onClick={() => setExportStack(stack.id)}
                          style={{
                            padding: '4px 8px',
                            borderRadius: '5px',
                            border: isActive ? `1.5px solid ${currentBasic.activeScheme.primary}` : '1px solid transparent',
                            background: isActive ? currentBasic.activeScheme.badgeMain.bg : 'transparent',
                            color: isActive ? currentBasic.activeScheme.primary : '#64748B',
                            fontSize: '0.68rem',
                            fontWeight: isActive ? '700' : '600',
                            cursor: 'pointer',
                            transition: 'all 0.15s ease'
                          }}
                        >
                          {stack.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Icon Pack Selector (Button Group) */}
                  <div style={{ display: 'flex', gap: '4px', background: '#F8FAFC', padding: '3px', borderRadius: '8px', border: '1px solid #E2E8F0', alignItems: 'center' }}>
                    {[
                      { id: 'lucide', label: '🎨 Lucide' },
                      { id: 'heroicons', label: '🛡️ Heroicons' },
                      { id: 'fontawesome', label: '🚩 FontAwesome' },
                      { id: 'phosphor', label: '📦 Phosphor' },
                      { id: 'native', label: '😊 Native' }
                    ].map(pack => {
                      const isActive = iconPack === pack.id;
                      return (
                        <button
                          key={pack.id}
                          type="button"
                          onClick={() => setIconPack(pack.id)}
                          style={{
                            padding: '4px 8px',
                            borderRadius: '5px',
                            border: isActive ? `1.5px solid ${currentBasic.activeScheme.primary}` : '1px solid transparent',
                            background: isActive ? currentBasic.activeScheme.badgeMain.bg : 'transparent',
                            color: isActive ? currentBasic.activeScheme.primary : '#64748B',
                            fontSize: '0.68rem',
                            fontWeight: isActive ? '700' : '600',
                            cursor: 'pointer',
                            transition: 'all 0.15s ease'
                          }}
                        >
                          {pack.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Copy Prompt AI */}
                  <button
                    type="button"
                    onClick={() => {
                      let stackInstructions = '';
                      if (exportStack === 'tailwind') stackInstructions = '\n\nIMPORTANT: Convert the provided JSX template into a React component using Tailwind CSS utility classes instead of inline styles or custom CSS classes.';
                      if (exportStack === 'vanilla') stackInstructions = '\n\nIMPORTANT: Convert the provided JSX template into pure HTML and Vanilla CSS without any React dependencies.';
                      if (exportStack === 'bootstrap') stackInstructions = '\n\nIMPORTANT: Convert the provided JSX template into HTML using standard Bootstrap 5 classes.';

                      let iconInstructions = '';
                      if (iconPack === 'lucide') iconInstructions = '\nIMPORTANT: Use "lucide-react" for all icons (e.g., <Home />, <Search />).';
                      if (iconPack === 'heroicons') iconInstructions = '\nIMPORTANT: Use "@heroicons/react" (Outline or Solid) for all icons.';
                      if (iconPack === 'fontawesome') iconInstructions = '\nIMPORTANT: Use "react-fontawesome" or standard FontAwesome classes (<i className="fa-solid fa-home"></i>) for all icons.';
                      if (iconPack === 'phosphor') iconInstructions = '\nIMPORTANT: Use "@phosphor-icons/react" for all icons.';
                      if (iconPack === 'native') iconInstructions = '\nIMPORTANT: Use native Unicode Emojis for icons instead of an external icon library.';

                      stackInstructions += iconInstructions;

                      const finalPrompt = currentPrompt + stackInstructions + `\n\nTemplate JSX:\n\`\`\`jsx\n${currentJsx}\n\`\`\``;
                      setActivePromptText(finalPrompt);
                      setIsPromptModalOpen(true);
                    }}
                    style={{
                      padding: '5px 12px',
                      borderRadius: '6px',
                      border: 'none',
                      background: copiedSection === 'drawer-prompt' ? '#059669' : currentBasic.activeScheme.primary,
                      color: '#FFFFFF',
                      fontSize: '0.72rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      boxShadow: '0 1px 4px rgba(0,0,0,0.15)',
                    }}
                  >
                    {'👁️ Preview AI Prompt'}
                  </button>

                  {/* Copy JSX */}
                  <button
                    type="button"
                    onClick={() => copyToClipboard(currentJsx, `${activeTab.toUpperCase()} JSX Code`, 'drawer-jsx')}
                    style={{
                      padding: '5px 10px',
                      borderRadius: '6px',
                      border: '1px solid #CBD5E1',
                      background: '#FFFFFF',
                      color: '#334155',
                      fontSize: '0.70rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                    }}
                  >
                    {copiedSection === 'drawer-jsx' ? '✓ JSX Copied!' : '💻 Copy JSX Code'}
                  </button>
                </div>
              </div>

              {/* ══════════════════════════════════════════════════════════════
                  🧱 1. UNIVERSAL BASIC CONTROLS (COLOR · RADIUS · SHADOW · FONT)
                  Applied across ALL 9 Components
              ══════════════════════════════════════════════════════════════ */}
              <div
                style={{
                  background: '#F8FAFC',
                  borderRadius: '10px',
                  border: '1px solid #E2E8F0',
                  padding: '12px 14px',
                  marginBottom: '16px',
                  boxSizing: 'border-box',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px', flexWrap: 'wrap', gap: '6px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.68rem', fontWeight: '800', color: currentBasic.activeScheme.primary, background: currentBasic.activeScheme.badgeMain.bg, padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      🧱 BASIC CONTROLS
                    </span>
                    <span style={{ fontSize: '0.74rem', fontWeight: '700', color: '#334155' }}>
                      Color · Radius · Shadow · Font for <span style={{ color: currentBasic.activeScheme.primary }}>{activeTab.toUpperCase()}</span>
                    </span>
                  </div>
                  <span style={{ fontSize: '0.62rem', color: '#64748B', fontWeight: '600' }}>
                    Changes immediately update the live preview canvas above
                  </span>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                    gap: '12px',
                  }}
                >
                  {/* 1. COLOR & THEME MODE — swatch buttons */}
                  <div style={{ minWidth: 0, gridColumn: '1 / -1' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <label style={{ fontSize: '0.64rem', fontWeight: '700', color: '#64748B', textTransform: 'uppercase' }}>
                        🎨 1. Color Scheme &amp; Theme:
                      </label>
                      <button
                        type="button"
                        onClick={() => currentBasic.setThemeMode(p => p === 'light' ? 'dark' : 'light')}
                        style={{
                          padding: '3px 10px',
                          borderRadius: '5px',
                          border: '1px solid #CBD5E1',
                          background: currentBasic.isDark ? '#0F172A' : '#FFFFFF',
                          color: currentBasic.isDark ? '#38BDF8' : '#0F172A',
                          fontSize: '0.68rem',
                          fontWeight: '700',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {currentBasic.isDark ? '🌙 Dark' : '☀️ Light'}
                      </button>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                      {Object.values(SCHEMES).map(s => {
                        const isActive = currentBasic.schemeKey === s.id;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            title={`${s.name} (${s.category})`}
                            onClick={() => currentBasic.setSchemeKey(s.id)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '5px',
                              padding: '4px 9px',
                              borderRadius: '20px',
                              border: isActive ? `2px solid ${s.primary}` : '1.5px solid #E2E8F0',
                              background: isActive ? s.badgeMain.bg : '#F8FAFC',
                              color: isActive ? s.primary : '#475569',
                              fontSize: '0.63rem',
                              fontWeight: isActive ? '700' : '500',
                              cursor: 'pointer',
                              boxShadow: isActive ? `0 0 0 2px ${s.primary}22` : 'none',
                              transition: 'all 0.15s ease',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            <span style={{
                              width: '9px',
                              height: '9px',
                              borderRadius: '50%',
                              background: `linear-gradient(135deg, ${s.dots[0]} 0%, ${s.dots[1] || s.primary} 100%)`,
                              flexShrink: 0,
                              display: 'inline-block',
                            }} />
                            {s.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>


                  {/* 2. CORNER RADIUS */}
                  <div style={{ minWidth: 0 }}>
                    <label style={{ display: 'block', fontSize: '0.64rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      📐 2. Corner Radius:
                    </label>
                    <div style={{ display: 'flex', gap: '3px' }}>
                      {[
                        { id: 'sharp', label: 'Sharp' },
                        { id: 'subtle', label: 'Subtle' },
                        { id: 'curved', label: 'Curved' },
                        { id: 'pill', label: 'Pill' },
                      ].map(r => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => currentBasic.setRadius(r.id)}
                          style={{
                            flex: 1,
                            minWidth: 0,
                            padding: '4px 2px',
                            borderRadius: '4px',
                            border: currentBasic.radius === r.id ? `1.5px solid ${currentBasic.activeScheme.primary}` : '1px solid #CBD5E1',
                            background: currentBasic.radius === r.id ? currentBasic.activeScheme.badgeMain.bg : '#FFFFFF',
                            color: currentBasic.radius === r.id ? currentBasic.activeScheme.primary : '#475569',
                            fontSize: '0.62rem',
                            fontWeight: currentBasic.radius === r.id ? '700' : '500',
                            cursor: 'pointer',
                            textAlign: 'center',
                          }}
                        >
                          {r.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 3. BOX SHADOW */}
                  <div style={{ minWidth: 0 }}>
                    <label style={{ display: 'block', fontSize: '0.64rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      ✨ 3. Box Shadow:
                    </label>
                    <div style={{ display: 'flex', gap: '3px' }}>
                      {[
                        { id: 'none', label: 'None' },
                        { id: 'soft', label: 'Soft' },
                        { id: 'floating', label: 'Floating' },
                        { id: 'glow', label: 'Neon' },
                      ].map(sh => (
                        <button
                          key={sh.id}
                          type="button"
                          onClick={() => currentBasic.setShadow(sh.id)}
                          style={{
                            flex: 1,
                            minWidth: 0,
                            padding: '4px 2px',
                            borderRadius: '4px',
                            border: currentBasic.shadow === sh.id ? `1.5px solid ${currentBasic.activeScheme.primary}` : '1px solid #CBD5E1',
                            background: currentBasic.shadow === sh.id ? currentBasic.activeScheme.badgeMain.bg : '#FFFFFF',
                            color: currentBasic.shadow === sh.id ? currentBasic.activeScheme.primary : '#475569',
                            fontSize: '0.62rem',
                            fontWeight: currentBasic.shadow === sh.id ? '700' : '500',
                            cursor: 'pointer',
                            textAlign: 'center',
                          }}
                        >
                          {sh.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 4. FONT & WEIGHT */}
                  <div style={{ minWidth: 0 }}>
                    <label style={{ display: 'block', fontSize: '0.64rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      🔤 4. Font & Weight:
                    </label>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <select
                        value={currentBasic.fontKey}
                        onChange={(e) => currentBasic.setFontKey(e.target.value)}
                        style={{
                          flex: 1,
                          minWidth: 0,
                          padding: '4px 6px',
                          borderRadius: '5px',
                          border: '1px solid #CBD5E1',
                          fontSize: '0.72rem',
                          fontWeight: '600',
                          background: '#FFFFFF',
                          color: '#0F172A',
                          cursor: 'pointer',
                          boxSizing: 'border-box',
                        }}
                      >
                        {Object.values(FONTS).map(f => (
                          <option key={f.id} value={f.id}>
                            {f.name} ({f.badge})
                          </option>
                        ))}
                      </select>
                      <select
                        value={currentBasic.fontWeight}
                        onChange={(e) => currentBasic.setFontWeight(e.target.value)}
                        style={{
                          width: '84px',
                          flexShrink: 0,
                          padding: '4px 4px',
                          borderRadius: '5px',
                          border: '1px solid #CBD5E1',
                          fontSize: '0.70rem',
                          fontWeight: '600',
                          background: '#FFFFFF',
                          color: '#0F172A',
                          cursor: 'pointer',
                          boxSizing: 'border-box',
                        }}
                      >
                        <option value="normal">400 Reg</option>
                        <option value="medium">500 Med</option>
                        <option value="semibold">600 Semi</option>
                        <option value="bold">700 Bold</option>
                        <option value="extrabold">900 Black</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* ══════════════════════════════════════════════════════════════
                  ⚙️ 2. COMPONENT-SPECIFIC CONTROLS
              ══════════════════════════════════════════════════════════════ */}
              <div style={{ marginBottom: '8px' }}>
                <span style={{ fontSize: '0.68rem', fontWeight: '800', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  ⚙️ Specific Options: {activeTab.toUpperCase()}
                </span>
              </div>

              {/* ── TABLE SPECIFIC CONTROLS ── */}
              {activeTab === 'table' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

                  {/* ① 10 TABLE DESIGN STYLES — full width */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.64rem', fontWeight: '700', color: '#64748B', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      1. Table Design Style:
                    </label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                      {TABLE_STYLES.map(opt => {
                        const isSelected = tableStyleChoice === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            title={opt.desc}
                            onClick={() => setTableStyleChoice(opt.id)}
                            style={{
                              padding: '5px 11px',
                              borderRadius: '20px',
                              border: isSelected ? `2px solid ${S_table.primary}` : '1.5px solid #E2E8F0',
                              background: isSelected ? S_table.badgeMain.bg : '#F8FAFC',
                              color: isSelected ? S_table.primary : '#334155',
                              fontSize: '0.68rem',
                              fontWeight: isSelected ? '700' : '500',
                              cursor: 'pointer',
                              whiteSpace: 'nowrap',
                              boxShadow: isSelected ? `0 0 0 2px ${S_table.primary}22` : 'none',
                              transition: 'all 0.13s ease',
                            }}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* ② DENSITY + HEADER BG + TOGGLES — 3 columns */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'auto auto auto 1fr', gap: '20px', alignItems: 'start' }}>

                    {/* Row Density */}
                    <div>
                      <label style={{ display: 'block', fontSize: '0.64rem', fontWeight: '700', color: '#64748B', marginBottom: '5px', textTransform: 'uppercase' }}>
                        2. Row Density:
                      </label>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        {[
                          { id: 'compact', icon: '▪' },
                          { id: 'normal', icon: '▫' },
                          { id: 'spacious', icon: '□' },
                        ].map(d => (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => setTableDensity(d.id)}
                            style={{
                              padding: '5px 12px',
                              borderRadius: '6px',
                              border: tableDensity === d.id ? `1.5px solid ${S_table.primary}` : '1px solid #CBD5E1',
                              background: tableDensity === d.id ? S_table.badgeMain.bg : '#FFFFFF',
                              color: tableDensity === d.id ? S_table.primary : '#475569',
                              fontSize: '0.68rem',
                              fontWeight: tableDensity === d.id ? '700' : '500',
                              cursor: 'pointer',
                              textTransform: 'capitalize',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {d.icon} {d.id}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Header BG */}
                    <div>
                      <label style={{ display: 'block', fontSize: '0.64rem', fontWeight: '700', color: '#64748B', marginBottom: '5px', textTransform: 'uppercase' }}>
                        Row Header BG:
                      </label>
                      <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                        {[
                          { id: 'accent', icon: '🔵' },
                          { id: 'subtle', icon: '🩶' },
                          { id: 'solid', icon: '⬛' },
                          { id: 'minimal', icon: '⬜' },
                        ].map(hb => (
                          <button
                            key={hb.id}
                            type="button"
                            onClick={() => setTableHeaderBgStyle(hb.id)}
                            style={{
                              padding: '5px 11px',
                              borderRadius: '6px',
                              border: tableHeaderBgStyle === hb.id ? `1.5px solid ${S_table.primary}` : '1px solid #E2E8F0',
                              background: tableHeaderBgStyle === hb.id ? S_table.badgeMain.bg : '#FAFAFA',
                              color: tableHeaderBgStyle === hb.id ? S_table.primary : '#475569',
                              fontSize: '0.68rem',
                              fontWeight: tableHeaderBgStyle === hb.id ? '700' : '500',
                              cursor: 'pointer',
                              textTransform: 'capitalize',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {hb.icon} {hb.id}
                          </button>
                        ))}
                        <input
                          type="color"
                          title="Custom Color Wheel"
                          value={customHeaderBg || '#000000'}
                          onChange={(e) => {
                            setCustomHeaderBg(e.target.value);
                            setTableHeaderBgStyle('custom');
                          }}
                          style={{
                            width: '32px',
                            height: '28px',
                            padding: '0',
                            border: tableHeaderBgStyle === 'custom' ? `2px solid ${S_table.primary}` : '1px solid #E2E8F0',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            background: 'none'
                          }}
                        />
                      </div>
                    </div>

                                        {/* Action Column Style */}
                    <div>
                      <label style={{ display: 'block', fontSize: '0.64rem', fontWeight: '700', color: '#64748B', marginBottom: '5px', textTransform: 'uppercase' }}>
                        Actions Style:
                      </label>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        {[
                          { id: 'text', label: '🔤 Text' },
                          { id: 'icon', label: '🖼️ Icon' },
                          { id: 'badge', label: '🏷️ Badge' },
                          { id: 'ellipsis', label: '⋮ Menu' },
                        ].map(act => (
                          <button
                            key={act.id}
                            type="button"
                            onClick={() => setTableActionStyle(act.id)}
                            style={{
                              padding: '5px 11px',
                              borderRadius: '6px',
                              border: tableActionStyle === act.id ? `1.5px solid ${S_table.primary}` : '1px solid #E2E8F0',
                              background: tableActionStyle === act.id ? S_table.badgeMain.bg : '#FAFAFA',
                              color: tableActionStyle === act.id ? S_table.primary : '#475569',
                              fontSize: '0.68rem',
                              fontWeight: tableActionStyle === act.id ? '700' : '500',
                              cursor: 'pointer',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {act.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Feature Toggles */}
                    <div>
                      <label style={{ display: 'block', fontSize: '0.64rem', fontWeight: '700', color: '#64748B', marginBottom: '5px', textTransform: 'uppercase' }}>
                        3. Feature Toggles:
                      </label>
                      <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                        {[
                          { label: 'Border', icon: '⬜', state: tableBordered, set: setTableBordered },
                          { label: 'Select', icon: '☑', state: tableSelectable, set: setTableSelectable },
                          { label: 'Zebra', icon: '🦓', state: tableZebra, set: setTableZebra },
                          { label: 'Hover', icon: '✨', state: tableHoverable, set: setTableHoverable },
                          { label: 'Search', icon: '🔍', state: tableSearchable, set: setTableSearchable },
                          { label: 'Paging', icon: '📄', state: tablePagination, set: setTablePagination },
                        ].map((feat, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => feat.set(!feat.state)}
                            style={{
                              padding: '5px 10px',
                              borderRadius: '6px',
                              border: feat.state ? `1.5px solid ${S_table.primary}` : '1px solid #E2E8F0',
                              background: feat.state ? S_table.badgeMain.bg : '#F8FAFC',
                              color: feat.state ? S_table.primary : '#64748B',
                              fontSize: '0.68rem',
                              fontWeight: feat.state ? '700' : '500',
                              cursor: 'pointer',
                              whiteSpace: 'nowrap',
                              transition: 'all 0.13s ease',
                            }}
                          >
                            {feat.icon} {feat.state ? '✓' : '✕'} {feat.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* ④ 14 TEXT EMPHASIS STYLES — full width, max space */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '7px' }}>
                      <label style={{ fontSize: '0.64rem', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        4. Global Text Emphasis Style:
                      </label>
                      <span style={{ fontSize: '0.60rem', fontWeight: '700', color: S_table.primary, background: S_table.badgeMain.bg, padding: '1px 7px', borderRadius: '9px', flexShrink: 0 }}>
                        {TEXT_BOLD_STYLES.length} styles
                      </span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '6px' }}>
                      {TEXT_BOLD_STYLES.map(bs => {
                        const isSelected = tableBoldStyle === bs.id;
                        return (
                          <button
                            key={bs.id}
                            type="button"
                            onClick={() => setTableBoldStyle(bs.id)}
                            style={{
                              padding: '7px 10px',
                              borderRadius: '7px',
                              border: isSelected ? `2px solid ${S_table.primary}` : (isDarkTable ? '1px solid rgba(255,255,255,0.06)' : '1px solid #E2E8F0'),
                              background: isSelected ? S_table.badgeMain.bg : (isDarkTable ? '#1E293B' : '#FAFAFA'),
                              color: isSelected ? S_table.primary : (isDarkTable ? '#F8FAFC' : '#334155'),
                              cursor: 'pointer',
                              textAlign: 'left',
                              display: 'flex',
                              flexDirection: 'row',
                              alignItems: 'center',
                              gap: '8px',
                              minWidth: 0,
                              boxSizing: 'border-box',
                              boxShadow: isSelected ? `0 2px 8px ${S_table.primary}28` : 'none',
                              transition: 'all 0.13s ease',
                            }}
                          >
                            {/* Live style preview rendered as JSX child */}
                            <span style={{ flexShrink: 0, fontSize: '0.72rem', minWidth: '75px', lineHeight: 1.3, whiteSpace: 'nowrap' }}>
                              {formatTextStyle('ENT-001', bs.id, S_table.primary, isDarkTable)}
                            </span>
                            <span style={{ display: 'flex', flexDirection: 'column', gap: '1px', minWidth: 0 }}>
                              <span style={{ fontSize: '0.64rem', fontWeight: isSelected ? '700' : '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                {bs.name}
                              </span>
                              <span style={{ fontSize: '0.56rem', opacity: 0.65, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                {bs.tag}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                </div>
              )}


              {/* ── PAGINATION SPECIFIC CONTROLS ── */}
              {activeTab === 'pagination' && (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '12px',
                  }}
                >
                  {/* 1. 6 Pagination Design Styles */}
                  <div style={{ minWidth: 0 }}>
                    <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      1. 6 Pagination Design Styles:
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '4px' }}>
                      {PAGINATION_STYLES.map(opt => {
                        const isSelected = pgStyle === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setPgStyle(opt.id)}
                            style={{
                              padding: '5px 7px',
                              borderRadius: '5px',
                              border: isSelected ? `1.5px solid ${S_pagination.primary}` : '1px solid #E2E8F0',
                              background: isSelected ? S_pagination.badgeBg : '#FAFAFA',
                              color: isSelected ? S_pagination.primary : '#334155',
                              fontSize: '0.67rem',
                              fontWeight: isSelected ? '700' : '400',
                              cursor: 'pointer',
                              textAlign: 'left',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              boxSizing: 'border-box',
                            }}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Size & Page Size Options */}
                  <div style={{ minWidth: 0 }}>
                    <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      2. Component Size:
                    </label>
                    <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
                      {['xs', 'sm', 'md', 'lg'].map(sz => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setPgSize(sz)}
                          style={{
                            flex: 1,
                            minWidth: 0,
                            padding: '4px 2px',
                            borderRadius: '4px',
                            border: pgSize === sz ? `1.5px solid ${S_pagination.primary}` : '1px solid #CBD5E1',
                            background: pgSize === sz ? S_pagination.badgeBg : '#FFFFFF',
                            color: pgSize === sz ? S_pagination.primary : '#475569',
                            fontSize: '0.66rem',
                            fontWeight: pgSize === sz ? '700' : '400',
                            cursor: 'pointer',
                            textTransform: 'uppercase',
                          }}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>

                    <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      Records Per Page (Page Size):
                    </label>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {[5, 10, 20, 50, 100].map(s => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => {
                            setPgPageSize(s);
                            const newTotal = Math.ceil(pgTotalRecords / s);
                            setPgTotalPages(newTotal);
                            setPgCurrentPage(1);
                          }}
                          style={{
                            flex: 1,
                            minWidth: 0,
                            padding: '3px 2px',
                            borderRadius: '4px',
                            border: pgPageSize === s ? `1.5px solid ${S_pagination.primary}` : '1px solid #E2E8F0',
                            background: pgPageSize === s ? S_pagination.badgeBg : '#FAFAFA',
                            color: pgPageSize === s ? S_pagination.primary : '#475569',
                            fontSize: '0.62rem',
                            fontWeight: pgPageSize === s ? '700' : '400',
                            cursor: 'pointer',
                          }}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 3. Feature Flags */}
                  <div style={{ minWidth: 0 }}>
                    <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      3. Pagination Features:
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '4px' }}>
                      {[
                        { label: 'Record Info', state: pgShowRecordInfo, set: setPgShowRecordInfo },
                        { label: 'Page Size Select', state: pgShowPageSizeSelect, set: setPgShowPageSizeSelect },
                        { label: 'First / Last', state: pgShowFirstLast, set: setPgShowFirstLast },
                        { label: 'Jump To Page', state: pgShowJumpTo, set: setPgShowJumpTo },
                        { label: 'Page Numbers', state: pgShowNumbers, set: setPgShowNumbers },
                      ].map((feat, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => feat.set(!feat.state)}
                          style={{
                            padding: '4px 4px',
                            minWidth: 0,
                            borderRadius: '4px',
                            border: feat.state ? `1.5px solid ${S_pagination.primary}` : '1px solid #E2E8F0',
                            background: feat.state ? S_pagination.badgeBg : '#F8FAFC',
                            color: feat.state ? S_pagination.primary : '#64748B',
                            fontSize: '0.62rem',
                            fontWeight: feat.state ? '700' : '500',
                            cursor: 'pointer',
                            textAlign: 'center',
                          }}
                        >
                          {feat.state ? '✓ ' : '✕ '} {feat.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 4. Test Data Controls */}
                  <div style={{ minWidth: 0 }}>
                    <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      4. Simulated Test Data:
                    </label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.70rem' }}>
                        <span>Total Records: <strong>{pgTotalRecords}</strong></span>
                        <input
                          type="range"
                          min="10"
                          max="500"
                          step="10"
                          value={pgTotalRecords}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setPgTotalRecords(val);
                            const newTotal = Math.ceil(val / pgPageSize);
                            setPgTotalPages(newTotal);
                            if (pgCurrentPage > newTotal) setPgCurrentPage(newTotal);
                          }}
                          style={{ width: '120px', accentColor: S_pagination.primary }}
                        />
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.70rem' }}>
                        <span>Active Page: <strong>{pgCurrentPage} / {pgTotalPages}</strong></span>
                        <div style={{ display: 'flex', gap: '3px' }}>
                          <button
                            type="button"
                            onClick={() => setPgCurrentPage(p => Math.max(1, p - 1))}
                            style={{ padding: '2px 6px', borderRadius: '3px', border: '1px solid #CBD5E1', fontSize: '0.66rem' }}
                          >
                            ◀ Prev
                          </button>
                          <button
                            type="button"
                            onClick={() => setPgCurrentPage(p => Math.min(pgTotalPages, p + 1))}
                            style={{ padding: '2px 6px', borderRadius: '3px', border: '1px solid #CBD5E1', fontSize: '0.66rem' }}
                          >
                            Next ▶
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ── MODAL SPECIFIC CONTROLS ── */}
              {activeTab === 'modal' && (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '12px',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      1. Modal Width Size:
                    </label>
                    <div style={{ display: 'flex', gap: '4px', marginBottom: '10px' }}>
                      {[
                        { id: 'sm', label: 'SM (380px)' },
                        { id: 'md', label: 'MD (480px)' },
                        { id: 'lg', label: 'LG (680px)' },
                        { id: 'xl', label: 'XL (880px)' },
                      ].map(sz => (
                        <button
                          key={sz.id}
                          type="button"
                          onClick={() => setModalSize(sz.id)}
                          style={{
                            flex: 1,
                            minWidth: 0,
                            padding: '5px 4px',
                            borderRadius: '5px',
                            border: modalSize === sz.id ? `1.5px solid ${S_modal.primary}` : '1px solid #CBD5E1',
                            background: modalSize === sz.id ? S_modal.badgeMain.bg : '#FAFAFA',
                            color: modalSize === sz.id ? S_modal.primary : '#475569',
                            fontSize: '0.66rem',
                            fontWeight: modalSize === sz.id ? '700' : '500',
                            cursor: 'pointer',
                            textAlign: 'center',
                          }}
                        >
                          {sz.label.split(' ')[0]}
                        </button>
                      ))}
                    </div>

                    <Button
                      size="sm"
                      variant="primary"
                      theme={isDarkModal ? 'dark' : 'light'}
                      onClick={() => setActiveModal(`choice-1-${selectedModalChoice}`)}
                      style={{ width: '100%' }}
                    >
                      🚀 Launch Real Pop-Up Dialog →
                    </Button>
                  </div>

                  <div style={{ gridColumn: '1 / -1', minWidth: 0 }}>
                    <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      2. Choose Modal Design Aesthetics (5 Presets):
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '6px' }}>
                      {MODAL_CHOICES.map((opt, idx) => {
                        const isSelected = selectedModalChoice === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setSelectedModalChoice(opt.id)}
                            style={{
                              padding: '8px 10px',
                              borderRadius: '8px',
                              border: isSelected ? `2px solid ${S_modal.primary}` : '1px solid #E2E8F0',
                              background: isSelected ? S_modal.badgeMain.bg : '#FAFAFA',
                              color: isSelected ? S_modal.primary : '#334155',
                              cursor: 'pointer',
                              textAlign: 'left',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '2px',
                              minWidth: 0,
                              boxSizing: 'border-box',
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                              <span style={{ fontSize: '0.74rem', fontWeight: isSelected ? '700' : '600' }}>
                                {opt.name.split('(')[0]}
                              </span>
                              <span style={{ fontSize: '0.58rem', fontWeight: '700', padding: '1px 5px', borderRadius: '3px', background: isSelected ? S_modal.primary : '#CBD5E1', color: isSelected ? '#FFFFFF' : '#475569' }}>
                                #{idx + 1}
                              </span>
                            </div>
                            <span style={{ fontSize: '0.62rem', color: isSelected ? S_modal.primary : '#64748B', opacity: 0.9 }}>
                              {opt.name.includes('(') ? opt.name.split('(')[1].replace(')', '') : ''}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* ── TYPOGRAPHY SPECIFIC CONTROLS ── */}
              {activeTab === 'typography' && (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '12px',
                  }}
                >
                  <div style={{ minWidth: 0, gridColumn: '1 / -1' }}>
                    <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      🧪 Custom Live Test Text Input:
                    </label>
                    <input
                      type="text"
                      value={typoCustomText}
                      onChange={(e) => setTypoCustomText(e.target.value)}
                      placeholder="Type custom text to see all 14 styles transform simultaneously..."
                      style={{
                        width: '100%',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        border: '1.5px solid #CBD5E1',
                        fontSize: '0.80rem',
                        fontWeight: '600',
                        background: '#FFFFFF',
                        color: '#0F172A',
                        outline: 'none',
                        boxSizing: 'border-box',
                        marginBottom: '8px',
                      }}
                    />

                    <label style={{ display: 'block', fontSize: '0.64rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      Quick Sample Presets:
                    </label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                      {['ENT-PC-001 Workstation', 'Dept 1 (Male)', 'Mr. Enterprise Director', 'RM 1,450.00', '192.168.10.45', 'Pending Calibration'].map(txt => (
                        <button
                          key={txt}
                          type="button"
                          onClick={() => setTypoCustomText(txt)}
                          style={{
                            padding: '4px 8px',
                            borderRadius: '4px',
                            border: '1px solid #CBD5E1',
                            background: typoCustomText === txt ? S_table.badgeMain.bg : '#F8FAFC',
                            color: typoCustomText === txt ? S_table.primary : '#334155',
                            fontSize: '0.66rem',
                            fontWeight: typoCustomText === txt ? '700' : '500',
                            cursor: 'pointer',
                          }}
                        >
                          {txt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ── BUTTON SPECIFIC CONTROLS ── */}
              {activeTab === 'button' && (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '12px',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      Button Variant:
                    </label>
                    <select
                      value={btnVariant}
                      onChange={(e) => setBtnVariant(e.target.value)}
                      style={{ width: '100%', padding: '5px 8px', borderRadius: '5px', border: '1px solid #CBD5E1', fontSize: '0.72rem', boxSizing: 'border-box' }}
                    >
                      {['primary', 'danger', 'success', 'warning', 'purple', 'secondary', 'ghost'].map(v => (
                        <option key={v} value={v}>{v.toUpperCase()}</option>
                      ))}
                    </select>
                  </div>

                  <div style={{ minWidth: 0 }}>
                    <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      Button Size:
                    </label>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {['xs', 'sm', 'md', 'lg', 'xl'].map(sz => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setBtnSize(sz)}
                          style={{
                            flex: 1,
                            minWidth: 0,
                            padding: '4px 4px',
                            borderRadius: '4px',
                            border: btnSize === sz ? `1.5px solid ${S_btn.primary}` : '1px solid #E2E8F0',
                            background: btnSize === sz ? S_btn.badgeMain.bg : '#FAFAFA',
                            color: btnSize === sz ? S_btn.primary : '#475569',
                            fontSize: '0.67rem',
                            fontWeight: btnSize === sz ? '700' : '400',
                            cursor: 'pointer',
                            textTransform: 'uppercase',
                          }}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ minWidth: 0 }}>
                    <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      State & Animation:
                    </label>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button
                        type="button"
                        onClick={() => setBtnLoading(p => !p)}
                        style={{
                          flex: 1,
                          minWidth: 0,
                          padding: '4px 6px',
                          borderRadius: '4px',
                          border: btnLoading ? `1.5px solid ${S_btn.primary}` : '1px solid #CBD5E1',
                          background: btnLoading ? S_btn.badgeMain.bg : '#FAFAFA',
                          color: btnLoading ? S_btn.primary : '#475569',
                          fontSize: '0.66rem',
                          fontWeight: '600',
                          cursor: 'pointer',
                        }}
                      >
                        {btnLoading ? '⏳ Loading ON' : '⏳ Loading OFF'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setBtnDisabled(p => !p)}
                        style={{
                          flex: 1,
                          minWidth: 0,
                          padding: '4px 6px',
                          borderRadius: '4px',
                          border: btnDisabled ? '1.5px solid #EF4444' : '1px solid #CBD5E1',
                          background: btnDisabled ? 'rgba(239, 68, 68, 0.12)' : '#FAFAFA',
                          color: btnDisabled ? '#DC2626' : '#475569',
                          fontSize: '0.66rem',
                          fontWeight: '600',
                          cursor: 'pointer',
                        }}
                      >
                        {btnDisabled ? '🚫 Disabled' : 'Active'}
                      </button>
                    </div>
                  </div>

                  <div style={{ minWidth: 0 }}>
                    <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      Icon & Button Text:
                    </label>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <select
                        value={btnIconKey}
                        onChange={(e) => setBtnIconKey(e.target.value)}
                        style={{ padding: '4px 6px', borderRadius: '5px', border: '1px solid #CBD5E1', fontSize: '0.72rem', boxSizing: 'border-box' }}
                      >
                        <option value="none">No Icon</option>
                        <option value="save">💾 Save</option>
                        <option value="plus">➕ Add</option>
                        <option value="search">🔍 Search</option>
                        <option value="trash">🗑️ Delete</option>
                        <option value="settings">⚙️ Settings</option>
                      </select>
                      <input
                        type="text"
                        value={btnText}
                        onChange={(e) => setBtnText(e.target.value)}
                        style={{ flex: 1, minWidth: 0, padding: '4px 8px', borderRadius: '5px', border: '1px solid #CBD5E1', fontSize: '0.74rem', boxSizing: 'border-box' }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ── CARD SPECIFIC CONTROLS ── */}
              {activeTab === 'card' && (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '12px',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      Card Style:
                    </label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                      {[
                        { id: 'glass', label: '🫧 Glass' },
                        { id: 'flat', label: '📄 Flat' },
                        { id: 'elevated', label: '🚀 Elevated' },
                        { id: 'accent-strip', label: '🏷️ Accent' },
                        { id: 'neon-glow', label: '⚡ Neon' },
                      ].map(st => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => setCardStyle(st.id)}
                          style={{
                            padding: '4px 6px',
                            borderRadius: '4px',
                            border: cardStyle === st.id ? `1.5px solid ${S_card.primary}` : '1px solid #E2E8F0',
                            background: cardStyle === st.id ? S_card.badgeMain.bg : '#FAFAFA',
                            color: cardStyle === st.id ? S_card.primary : '#475569',
                            fontSize: '0.67rem',
                            fontWeight: cardStyle === st.id ? '700' : '400',
                            cursor: 'pointer',
                          }}
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ minWidth: 0 }}>
                    <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      Header Vibrant & Size:
                    </label>
                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                      {['sm', 'md', 'lg'].map(sz => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setCardSize(sz)}
                          style={{
                            flex: 1,
                            minWidth: '35px',
                            padding: '4px 4px',
                            borderRadius: '4px',
                            border: cardSize === sz ? `1.5px solid ${S_card.primary}` : '1px solid #E2E8F0',
                            background: cardSize === sz ? S_card.badgeMain.bg : '#FAFAFA',
                            color: cardSize === sz ? S_card.primary : '#475569',
                            fontSize: '0.67rem',
                            fontWeight: cardSize === sz ? '700' : '400',
                            cursor: 'pointer',
                            textTransform: 'uppercase',
                          }}
                        >
                          {sz}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => setCardHeaderVibrant(p => !p)}
                        style={{
                          padding: '4px 8px',
                          borderRadius: '4px',
                          border: cardHeaderVibrant ? `1.5px solid ${S_card.primary}` : '1px solid #CBD5E1',
                          background: cardHeaderVibrant ? S_card.badgeMain.bg : '#FAFAFA',
                          color: cardHeaderVibrant ? S_card.primary : '#475569',
                          fontSize: '0.66rem',
                          fontWeight: '600',
                          cursor: 'pointer',
                        }}
                      >
                        {cardHeaderVibrant ? '🌈 Header On' : 'Header Off'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ── ALERT & TOAST SPECIFIC CONTROLS ── */}
              {activeTab === 'alert' && (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '12px',
                  }}
                >
                  {/* 1. Alert Banner & Toast Size */}
                  <div style={{ minWidth: 0 }}>
                    <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      1. Banner / Toast Size:
                    </label>
                    <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
                      {[
                        { id: 'xs', label: '💊 XS (Toast Pill)' },
                        { id: 'sm', label: 'SM (Compact)' },
                        { id: 'md', label: 'MD (Standard)' },
                        { id: 'lg', label: 'LG (Spacious)' },
                      ].map(sz => (
                        <button
                          key={sz.id}
                          type="button"
                          onClick={() => setAlertSize(sz.id)}
                          style={{
                            flex: 1,
                            minWidth: 0,
                            padding: '5px 3px',
                            borderRadius: '4px',
                            border: alertSize === sz.id ? `1.5px solid ${S_alert.primary}` : '1px solid #CBD5E1',
                            background: alertSize === sz.id ? S_alert.badgeMain.bg : '#FFFFFF',
                            color: alertSize === sz.id ? S_alert.primary : '#475569',
                            fontSize: '0.64rem',
                            fontWeight: alertSize === sz.id ? '700' : '400',
                            cursor: 'pointer',
                            textAlign: 'center',
                          }}
                        >
                          {sz.label}
                        </button>
                      ))}
                    </div>

                    <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      Alert Variant:
                    </label>
                    <div style={{ display: 'flex', gap: '3px' }}>
                      {['info', 'success', 'warning', 'danger', 'primary'].map(v => (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setAlertVariant(v)}
                          style={{
                            flex: 1,
                            minWidth: 0,
                            padding: '4px 2px',
                            borderRadius: '4px',
                            border: alertVariant === v ? `1.5px solid ${S_alert.primary}` : '1px solid #E2E8F0',
                            background: alertVariant === v ? S_alert.badgeMain.bg : '#FAFAFA',
                            color: alertVariant === v ? S_alert.primary : '#475569',
                            fontSize: '0.62rem',
                            fontWeight: alertVariant === v ? '700' : '400',
                            cursor: 'pointer',
                            textTransform: 'uppercase',
                          }}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 2. Alert Layout Style (Toast, Banner, Glass, etc) */}
                  <div style={{ minWidth: 0 }}>
                    <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      2. Layout Style:
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(105px, 1fr))', gap: '4px', marginBottom: '8px' }}>
                      {ALERT_STYLES.map(st => {
                        const isSelected = alertStyleChoice === st.id;
                        return (
                          <button
                            key={st.id}
                            type="button"
                            onClick={() => setAlertStyleChoice(st.id)}
                            style={{
                              padding: '4px 6px',
                              borderRadius: '4px',
                              border: isSelected ? `1.5px solid ${S_alert.primary}` : '1px solid #E2E8F0',
                              background: isSelected ? S_alert.badgeMain.bg : '#FAFAFA',
                              color: isSelected ? S_alert.primary : '#475569',
                              fontSize: '0.66rem',
                              fontWeight: isSelected ? '700' : '400',
                              cursor: 'pointer',
                              textAlign: 'left',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              boxSizing: 'border-box',
                            }}
                          >
                            {st.label}
                          </button>
                        );
                      })}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <button
                        type="button"
                        onClick={() => setAlertDismissible(p => !p)}
                        style={{
                          padding: '4px 8px',
                          borderRadius: '4px',
                          border: alertDismissible ? `1.5px solid ${S_alert.primary}` : '1px solid #CBD5E1',
                          background: alertDismissible ? S_alert.badgeMain.bg : '#FAFAFA',
                          color: alertDismissible ? S_alert.primary : '#475569',
                          fontSize: '0.66rem',
                          fontWeight: '600',
                          cursor: 'pointer',
                        }}
                      >
                        {alertDismissible ? '✕ Dismissible ON' : 'Dismissible OFF'}
                      </button>

                      <Button
                        size="xs"
                        variant="primary"
                        theme={isDarkAlert ? 'dark' : 'light'}
                        onClick={triggerFloatingToast}
                      >
                        🚀 Test Toast
                      </Button>
                    </div>

                    {/* Animation Picker */}
                    <div style={{ gridColumn: '1 / -1', minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '5px' }}>
                        <label style={{ fontSize: '0.64rem', fontWeight: '700', color: '#64748B', textTransform: 'uppercase' }}>
                          🎬 Entrance Animation:
                        </label>
                        <button
                          type="button"
                          title="Replay animation"
                          onClick={() => setAlertAnimKey(k => k + 1)}
                          style={{
                            padding: '3px 10px',
                            borderRadius: '5px',
                            border: `1.5px solid ${S_alert.primary}`,
                            background: S_alert.badgeMain.bg,
                            color: S_alert.primary,
                            fontSize: '0.65rem',
                            fontWeight: '700',
                            cursor: 'pointer',
                          }}
                        >
                          ▶ Replay
                        </button>
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                        {ALERT_ANIMATIONS.map(anim => {
                          const isActive = alertAnimation === anim.id;
                          return (
                            <button
                              key={anim.id}
                              type="button"
                              title={anim.desc}
                              onClick={() => { setAlertAnimation(anim.id); setAlertAnimKey(k => k + 1); }}
                              style={{
                                padding: '3px 8px',
                                borderRadius: '14px',
                                border: isActive ? `1.5px solid ${S_alert.primary}` : '1px solid #E2E8F0',
                                background: isActive ? S_alert.badgeMain.bg : '#F8FAFC',
                                color: isActive ? S_alert.primary : '#475569',
                                fontSize: '0.62rem',
                                fontWeight: isActive ? '700' : '500',
                                cursor: 'pointer',
                                transition: 'all 0.13s ease',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {anim.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>


                  {/* 3. Title & Message Inputs */}
                  <div style={{ gridColumn: '1 / -1', minWidth: 0 }}>
                    <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                      3. Title & Content Text:
                    </label>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <input
                        type="text"
                        value={alertTitle}
                        onChange={(e) => setAlertTitle(e.target.value)}
                        placeholder="Notification Title / Prefix..."
                        style={{ flex: '1 1 140px', minWidth: '120px', padding: '6px 8px', borderRadius: '5px', border: '1px solid #CBD5E1', fontSize: '0.74rem', fontWeight: '600', boxSizing: 'border-box' }}
                      />
                      <input
                        type="text"
                        value={alertMessage}
                        onChange={(e) => setAlertMessage(e.target.value)}
                        placeholder="Notification message body..."
                        style={{ flex: '2 1 200px', minWidth: '180px', padding: '6px 8px', borderRadius: '5px', border: '1px solid #CBD5E1', fontSize: '0.74rem', boxSizing: 'border-box' }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ── SIDEBAR SPECIFIC CONTROLS ── */}
              {activeTab === 'sidebar' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.68rem', color: '#64748B' }}>
                    Interactive enterprise management navigation sidebar with role-based tiered menus.
                  </span>
                </div>
              )}

              {/* ── FOOTER SPECIFIC CONTROLS ── */}
              {activeTab === 'footer' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.68rem', color: '#64748B' }}>
                    Official Global Enterprise system footer with active server status indicator and Ministry of Health copyright.
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

      </div>{/* /container */}

      {/* ══ MODAL INSTANCES ══════════════════════════════════════════════ */}
      <Modal
        isOpen={activeModal === 'choice-1-glass'}
        onClose={() => setActiveModal(null)}
        title="Register IT Device (Corporate Glass)"
        subtitle="Frosted corporate glass aesthetic"
        icon="🌟"
        size={modalSize}
        theme={isDarkModal ? 'dark' : 'light'}
        scheme={modalSchemeKey}
        modalStyle="glass"
        footer={
          <>
            <Button size="sm" variant="secondary" onClick={() => setActiveModal(null)}>Cancel</Button>
            <Button size="sm" variant="primary" onClick={() => setActiveModal(null)}>Save Asset</Button>
          </>
        }
      >
        <div style={{ fontSize: '0.82rem', color: '#475569' }}>
          Equipment intake registration form featuring 16px frosted glassmorphic backdrop.
        </div>
      </Modal>

      <Modal
        isOpen={activeModal === 'choice-2-elevated'}
        onClose={() => setActiveModal(null)}
        title="Enterprise Network Logs (Elevated Modern)"
        subtitle="Deep floating shadow 0 25px 60px and 22px rounded corners"
        icon="🚀"
        size={modalSize}
        theme={isDarkModal ? 'dark' : 'light'}
        scheme={modalSchemeKey}
        modalStyle="elevated"
        footer={<Button size="sm" variant="secondary" onClick={() => setActiveModal(null)}>Close</Button>}
      >
        <div style={{ fontSize: '0.82rem', color: '#475569' }}>
          Enterprise network log data table with modern elevated floating shadow.
        </div>
      </Modal>

      <Modal
        isOpen={activeModal === 'choice-3-minimal'}
        onClose={() => setActiveModal(null)}
        title="Equipment Specifications (Minimalist Sharp)"
        subtitle="6px sharp corners, hairline borders, and high data density"
        icon="🏢"
        size={modalSize}
        theme={isDarkModal ? 'dark' : 'light'}
        scheme={modalSchemeKey}
        modalStyle="minimal"
        footer={<Button size="sm" variant="primary" onClick={() => setActiveModal(null)}>Confirm</Button>}
      >
        <div style={{ fontSize: '0.82rem', color: '#475569' }}>
          Enterprise specification format with clean compact data density.
        </div>
      </Modal>

      <Modal
        isOpen={activeModal === 'choice-4-sheet'}
        onClose={() => setActiveModal(null)}
        title="Task Confirmation (Action Sheet Dialog)"
        subtitle="3px top Accent Strip with structured action buttons"
        icon="📑"
        size={modalSize}
        theme={isDarkModal ? 'dark' : 'light'}
        scheme={modalSchemeKey}
        modalStyle="sheet"
        footer={<Button size="sm" variant="warning" onClick={() => setActiveModal(null)}>Execute</Button>}
      >
        <div style={{ fontSize: '0.82rem', color: '#475569' }}>
          Tiered action confirmation dialog with top accent color strip.
        </div>
      </Modal>

      <Modal
        isOpen={activeModal === 'choice-5-neon'}
        onClose={() => setActiveModal(null)}
        title="IT Cyber Diagnostics (Cyber Titanium Neon)"
        subtitle="Dark titanium obsidian glass with vibrant glowing neon borders"
        icon="⚡"
        size={modalSize}
        theme="dark"
        scheme={modalSchemeKey}
        modalStyle="neon"
        footer={<Button size="sm" variant="primary" theme="dark" onClick={() => setActiveModal(null)}>Rescan</Button>}
      >
        <div style={{ fontSize: '0.82rem', color: '#94A3B8' }}>
          IT cybersecurity diagnostics console with high-definition glowing neon borders.
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={activeModal === 'confirm-danger'}
        onClose={() => setActiveModal(null)}
        onConfirm={() => {
          setConfirmLoading(true);
          setTimeout(() => {
            setConfirmLoading(false);
            setActiveModal(null);
          }, 800);
        }}
        variant="danger"
        title="Delete Incident Record?"
        message="Are you sure you want to permanently delete this incident ticket from the system?"
        isLoading={confirmLoading}
      />

      {/* ── AI PROMPT PREVIEW MODAL ── */}
      <Modal
        isOpen={isPromptModalOpen}
        onClose={() => setIsPromptModalOpen(false)}
        title="AI Prompt Preview"
        subtitle="Review the generated instruction before copying"
        icon="📋"
        size="lg"
        theme="light"
        scheme="steel"
        modalStyle="elevated"
        footer={
          <div style={{ display: 'flex', gap: '8px', width: '100%', justifyContent: 'flex-end' }}>
            <button
              onClick={() => setIsPromptModalOpen(false)}
              style={{ padding: '6px 14px', borderRadius: '6px', border: '1px solid #CBD5E1', background: '#FFFFFF', color: '#475569', fontSize: '0.8rem', cursor: 'pointer' }}
            >
              Cancel
            </button>
            <button
              onClick={() => {
                copyToClipboard(activePromptText, 'AI Prompt', 'drawer-prompt');
                setIsPromptModalOpen(false);
              }}
              style={{ padding: '6px 14px', borderRadius: '6px', border: 'none', background: '#0F766E', color: '#FFFFFF', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer' }}
            >
              Copy to Clipboard
            </button>
          </div>
        }
      >
        <textarea
          readOnly
          value={activePromptText}
          style={{
            width: '100%',
            height: '350px',
            padding: '12px',
            borderRadius: '8px',
            border: '1px solid #E2E8F0',
            background: '#F8FAFC',
            color: '#1E293B',
            fontFamily: 'ui-monospace, monospace',
            fontSize: '0.75rem',
            lineHeight: '1.4',
            resize: 'none',
            outline: 'none',
            boxSizing: 'border-box'
          }}
        />
      </Modal>
    </div>
  );
}
