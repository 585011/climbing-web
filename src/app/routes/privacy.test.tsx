import { render, screen } from '@testing-library/react'
import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/react-router'
import { describe, expect, it, vi } from 'vitest'
import { routeTree } from '../routeTree.gen'

vi.mock('@auth0/auth0-react', () => ({
  useAuth0: () => ({
    isLoading: true,
    isAuthenticated: false,
    error: undefined,
    loginWithRedirect: vi.fn(),
    logout: vi.fn(),
  }),
}))

describe('/privacy route', () => {
  it('renders the privacy policy without requiring authentication', async () => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ['/privacy'] }),
    })

    render(<RouterProvider router={router} />)

    expect(
      await screen.findByRole('heading', { name: /privacy policy/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'martinae0123@gmail.com' }),
    ).toHaveAttribute('href', 'mailto:martinae0123@gmail.com')
    expect(screen.getByText(/Me → Delete account/i)).toBeInTheDocument()
  })
})
