import type { CSSProperties } from 'react';
import { useApp } from '../context/AppContext';

export const COLORS = { brand: '#1F5FBF', teal: '#0D9496', cyan: '#06B6D4', bio: '#16A34A', navy: '#0B1D3A', amber: '#F59E0B', slate: '#94A3B8' };
export const SERIES = [COLORS.brand, COLORS.teal, COLORS.cyan, COLORS.bio, COLORS.navy, COLORS.slate];

export function useChartTheme() {
  const { isDark } = useApp();
  return {
    axis: isDark ? '#96A8C0' : '#546882',
    grid: isDark ? '#20304A' : '#E3EAF3',
    tooltip: { background: isDark ? '#0E192D' : '#FFFFFF', border: `1px solid ${isDark ? '#20304A' : '#DFE6F0'}`, borderRadius: 12, fontSize: 12, color: isDark ? '#E5EDF8' : '#0B1D3A', boxShadow: '0 8px 24px rgba(0,0,0,.12)' } as CSSProperties,
    isDark,
    brand: isDark ? '#6EA8FA' : COLORS.brand,
    teal: isDark ? '#2DD4BF' : COLORS.teal,
    bio: isDark ? '#4ADE80' : COLORS.bio,
    cyan: COLORS.cyan,
    navy: isDark ? '#E5EDF8' : COLORS.navy,
  };
}
