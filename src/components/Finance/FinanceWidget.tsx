import React, { useState } from 'react'
import { useThemeMode } from '../../ThemeContext'

export const FinanceWidget: React.FC = () => {
  const { mode } = useThemeMode()
  const isDark = mode === 'dark'

  const [balance, setBalance] = useState(1000)
  const [amount, setAmount] = useState('')

  const numAmount = Number(amount) || 0

  const handleAdd = () => setBalance((b) => b + numAmount)
  const handleSub = () => setBalance((b) => b - numAmount)

  const wrapperStyle: React.CSSProperties = {
    padding: 16,
    borderRadius: 12,
    backgroundColor: isDark ? '#020617' : '#ffffff',
    color: isDark ? '#e2e8f0' : '#111827',
    boxShadow: '0 10px 30px rgba(15,23,42,0.12)',
  }

  const inputStyle: React.CSSProperties = {
    padding: 8,
    borderRadius: 8,
    border: `1px solid ${isDark ? '#1e293b' : '#d1d5db'}`,
    backgroundColor: isDark ? '#020617' : '#f9fafb',
    color: 'inherit',
    marginRight: 8,
  }

  const btnStyle: React.CSSProperties = {
    padding: '8px 12px',
    borderRadius: 8,
    border: 'none',
    cursor: 'pointer',
    backgroundColor: '#22c55e',
    color: '#fff',
    fontWeight: 500,
    marginRight: 8,
  }

  const btnDangerStyle: React.CSSProperties = {
    ...btnStyle,
    backgroundColor: '#ef4444',
  }

  return (
    <section style={wrapperStyle}>
      <h2 style={{ marginTop: 0, marginBottom: 8 }}>Финансовый трекер</h2>
      <p id="balance" style={{ marginTop: 0, marginBottom: 12 }}>
        Текущий баланс: <strong>{balance} руб</strong>
      </p>

      <div>
        <input
          id="spinbutton"
          style={inputStyle}
          type="number"
          value={amount}
          placeholder="Сумма"
          onChange={(e) => setAmount(e.target.value)}
        />
        <button id="addButton" type="button" style={btnStyle} onClick={handleAdd}>
          + Добавить
        </button>
        <button type="button" style={btnDangerStyle} onClick={handleSub}>
          − Списать
        </button>
      </div>
    </section>
  )
}
