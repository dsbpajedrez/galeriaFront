import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import App from '@/App'
import { store } from '@/store/store'
import { describe, it, expect } from 'vitest'

describe('App routes', () => {
  it('renderiza la HomePage en /', () => {
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/']}>
          <App />
        </MemoryRouter>
      </Provider>,
    )

    expect(
      screen.getByRole('heading', { name: /exposición virtual/i }),
    ).toBeInTheDocument()
  })
})

