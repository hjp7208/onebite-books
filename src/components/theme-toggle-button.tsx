'use client';

import { useTheme } from "./theme-provider";

export default function ThemeToggleButton() {
    const {theme, toggle} = useTheme();

    return(
        <button onClick={toggle} className="px-4 py-2 rounded-lg border transition-colors dark:border-gray-600 hover:opacity-80" aria-label={`현재 ${theme} 모드. 클릭 시 전환`}>
            {theme === 'light' ? '🌙 다크 모드' : '☀️ 라이트 모드'}
        </button>
    )
}