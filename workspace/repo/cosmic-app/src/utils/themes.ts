import { Theme, ThemeConfig } from '../types';

export const themes: Record<Theme, ThemeConfig> = {
  cosmic: {
    name: 'Cosmic',
    background: 'linear-gradient(135deg, #0a0a1a 0%, #0d0d2b 50%, #1a0a2e 100%)',
    particleColors: ['#a78bfa', '#818cf8', '#6366f1', '#c4b5fd', '#ddd6fe', '#38bdf8'],
    starColor: '#e2e8f0',
    accentColor: '#a78bfa',
    textColor: '#e2e8f0',
    glowColor: 'rgba(167, 139, 250, 0.4)',
  },
  aurora: {
    name: 'Aurora',
    background: 'linear-gradient(135deg, #020c0f 0%, #041a20 50%, #02100f 100%)',
    particleColors: ['#34d399', '#10b981', '#6ee7b7', '#67e8f9', '#22d3ee', '#a7f3d0'],
    starColor: '#d1fae5',
    accentColor: '#34d399',
    textColor: '#d1fae5',
    glowColor: 'rgba(52, 211, 153, 0.4)',
  },
  nebula: {
    name: 'Nebula',
    background: 'linear-gradient(135deg, #1a0510 0%, #2d0a20 50%, #1a0520 100%)',
    particleColors: ['#f472b6', '#ec4899', '#fb7185', '#f9a8d4', '#fda4af', '#e879f9'],
    starColor: '#fce7f3',
    accentColor: '#f472b6',
    textColor: '#fce7f3',
    glowColor: 'rgba(244, 114, 182, 0.4)',
  },
  solar: {
    name: 'Solar',
    background: 'linear-gradient(135deg, #1a0800 0%, #2d1500 50%, #1a0a00 100%)',
    particleColors: ['#fbbf24', '#f59e0b', '#fcd34d', '#fb923c', '#f97316', '#fdba74'],
    starColor: '#fef3c7',
    accentColor: '#fbbf24',
    textColor: '#fef3c7',
    glowColor: 'rgba(251, 191, 36, 0.4)',
  },
};
