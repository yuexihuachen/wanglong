'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import Sun from '@/data/sun.svg'
import Moon from '@/data/moon.svg'

const ThemeSwitch = () => {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme, resolvedTheme } = useTheme()

  // When mounted on client, now we can show the UI
  useEffect(() => setMounted(true), [])

  const onThemeChange = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  }

  if (!mounted) {
    // 占位符，尺寸与服务端保持一致，避免布局抖动
    return <div className="h-4 w-4" />
  }

  return (
    <div className="flex items-center">
      <div className="relative inline-block text-left">
        <button
          className="hover:text-primary-500 dark:hover:text-primary-400 flex items-center justify-center"
          type="button"
          onClick={onThemeChange}
        >
          {resolvedTheme === 'dark' ? (
            <Moon className="h-4 w-4" />
          ) : (
            <Sun className="h-4.5 w-4.5" />
          )}
        </button>
      </div>
    </div>
  )
}

export default ThemeSwitch
