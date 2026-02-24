import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '../App'

describe('App component', () => {
  it('updates balance after adding money', async () => {
    const user = userEvent.setup()
    render(<App />)

    const section = screen.getByRole('heading', { name: 'Финансовый трекер' }).closest('section')
    expect(section).not.toBeNull()

    const scope = within(section as HTMLElement)
    const balanceBeforeEl = scope.getByText(/Текущий баланс:/i)
    const balanceBefore = Number((balanceBeforeEl.textContent).match(/\d+/)?.[0])

    const amountInput = scope.getByPlaceholderText('Сумма')
    await user.clear(amountInput)
    await user.type(amountInput, '500')

    await user.click(scope.getByRole('button', { name: '+ Добавить' }))

    const balanceAfterEl = scope.getByText(/Текущий баланс:/i)
    const balanceAfter = Number((balanceAfterEl.textContent ?? '').match(/\d+/)?.[0])

    expect(balanceAfter).toBe(balanceBefore + 500)
  })
})
