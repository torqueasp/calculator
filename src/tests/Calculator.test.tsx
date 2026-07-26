import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Calculator } from '../components/Calculator'

describe('Calculator component', () => {
  it('performs addition via button clicks', async () => {
    const user = userEvent.setup()
    render(<Calculator />)

    await user.click(screen.getByRole('button', { name: '2' }))
    await user.click(screen.getByRole('button', { name: 'Add' }))
    await user.click(screen.getByRole('button', { name: '3' }))
    await user.click(screen.getByRole('button', { name: 'Equals' }))

    expect(screen.getByRole('status')).toHaveTextContent('5')
  })

  it('supports keyboard input', async () => {
    const user = userEvent.setup()
    render(<Calculator />)

    await user.keyboard('7*6{Enter}')

    expect(screen.getByRole('status')).toHaveTextContent('42')
  })

  it('clears with AC', async () => {
    const user = userEvent.setup()
    render(<Calculator />)

    await user.click(screen.getByRole('button', { name: '9' }))
    await user.click(screen.getByRole('button', { name: 'Clear all' }))

    expect(screen.getByRole('status')).toHaveTextContent('0')
  })
})
