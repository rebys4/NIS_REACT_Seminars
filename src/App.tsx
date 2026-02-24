import React from 'react'
import { ThemeModeProvider } from './AppThemeProvider'

import { Header } from './components/Header/Header'
import { TodoWidget } from './components/Todo/Todo'
import { WeatherWidget } from './components/Weather/WeatherWidget'
import { FinanceWidget } from './components/Finance/FinanceWidget'

const App: React.FC = () => {
  return (
    <ThemeModeProvider>
      <div className="dashboard-root">
        <Header />

        <main className="dashboard-content">
          <section>
            <TodoWidget />
          </section>

          <section>
            <WeatherWidget />
          </section>

          <section className="full-width">
            <FinanceWidget />
          </section>
        </main>
      </div>
    </ThemeModeProvider>
  )
}

export default App
