import React, { useMemo, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'

import { ThemeModeContext, type ThemeMode } from './ThemeContext'

const STORAGE_KEY = 'dashboard_theme'

interface ThemeModeProviderProps {
  children: ReactNode
}

export const ThemeModeProvider: React.FC<ThemeModeProviderProps> = ({ children }) => {
  const [mode, setMode] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light'
    const saved = window.localStorage.getItem(STORAGE_KEY) as ThemeMode | null
    return saved ?? 'light'
  })

  const toggleMode = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: { main: '#6366f1' },
          secondary: { main: '#22c55e' },
          background: {
            default: mode === 'light' ? '#f3f4f6' : '#020617',
            paper: mode === 'light' ? '#ffffff' : '#020617',
          },
        },
        typography: {
          fontFamily: '"Inter", system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
        },
      }),
    [mode],
  )

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    window.localStorage.setItem(STORAGE_KEY, mode)
    document.body.classList.toggle('theme-dark', mode === 'dark')
    document.body.classList.toggle('theme-light', mode === 'light')
  }, [mode])

  return (
    <ThemeModeContext.Provider value={{ mode, toggleMode }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  )
}
