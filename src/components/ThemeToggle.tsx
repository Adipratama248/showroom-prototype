'use client';

import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

interface ThemeToggleProps {
  className?: string;
}

export default function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`min-w-[42px] min-h-[42px] rounded-xl flex items-center justify-center transition-all active:scale-95 border ${
        theme === 'dark'
          ? 'bg-neutral-900 border-neutral-800 text-amber-400 hover:text-amber-300 hover:border-neutral-700'
          : 'bg-white border-slate-200 text-slate-700 hover:text-slate-900 shadow-sm hover:border-slate-300'
      } ${className}`}
      aria-label={theme === 'dark' ? 'Ganti ke Mode Terang (Light Mode)' : 'Ganti ke Mode Gelap (Dark Mode)'}
      title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5 transition-transform rotate-0 hover:rotate-45" />
      ) : (
        <Moon className="w-5 h-5 transition-transform rotate-0 hover:-rotate-12" />
      )}
    </button>
  );
}
