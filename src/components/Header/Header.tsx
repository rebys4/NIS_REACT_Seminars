import React from 'react'
import styles from './Header.module.css'
import { useThemeMode } from '../../ThemeContext'

export const Header: React.FC = () => {
  const { mode, toggleMode } = useThemeMode()
  const isDark = mode === 'dark'

  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <span className={styles.title}>Мой Дашборд</span>
        <span className={styles.subtitle}>To-Do - Погода - Финансы</span>
      </div>

      <button className={styles.themeToggle} onClick={toggleMode}>
        {isDark ? 'Тёмная' : 'Светлая'}
      </button>
    </header>
  )
}
