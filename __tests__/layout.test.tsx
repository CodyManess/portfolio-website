import { render, screen } from '@testing-library/react'
import RootLayout from '@/app/layout'

jest.mock('next/font/local', () => () => ({
  className: 'mock-font',
  variable: '--mock-font',
}))

jest.mock('next/navigation', () => ({
  usePathname: () => '/',
}))

describe('RootLayout', () => {
  it('renders skip link, desktop/mobile navigation chrome, footer, and page children', () => {
    const consoleSpy = jest
      .spyOn(console, 'error')
      .mockImplementation((...args: unknown[]) => {
        if (
          typeof args[0] === 'string' &&
          args[0].includes('cannot be a child of')
        ) {
          return
        }
        console.warn(...args)
      })

    try {
      render(
        <RootLayout>
          <main id="main-content">
            <h1>Portfolio Content</h1>
          </main>
        </RootLayout>,
        { container: document.documentElement }
      )

      const skipLink = screen.getByRole('link', {
        name: /skip to main content/i,
      })
      expect(skipLink).toHaveAttribute('href', '#main-content')
      expect(screen.getByRole('banner')).toBeInTheDocument()
      expect(
        screen.getByRole('navigation', { name: /main/i })
      ).toBeInTheDocument()
      expect(
        screen.getByRole('navigation', { name: /mobile/i })
      ).toBeInTheDocument()
      expect(screen.getByRole('contentinfo')).toBeInTheDocument()
      expect(
        screen.getByRole('heading', { level: 1, name: 'Portfolio Content' })
      ).toBeInTheDocument()
    } finally {
      consoleSpy.mockRestore()
    }
  })
})
