import { render, screen, fireEvent } from '@testing-library/react'
import Credentials from '@/components/sections/credentials/credentials'
import type { EducationData } from '@/types/education'
import { IconType } from '@/types/education'
import mtsucampus from '@public/credentials/mtsucampus.webp'

describe('Credentials', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders education data after successful fetch', async () => {
    const mockEducationData: EducationData = {
      degrees: [
        {
          schoolName: 'University of Mocking',
          title: 'Bachelor of Science in Computer Science',
          subtitle: 'Concentration in Software Engineering',
          date: 'Aug 2017 - May 2021',
          schoolLink: 'https://www.mock.edu',
          photo: mtsucampus,
          awards: ["Dean's List"],
          courses: [],
        },
      ],
      certs: [
        {
          name: 'Mock Certified Developer',
          org: 'Mocking Inc.',
          icon: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
          iconType: IconType.Logo,
          description: 'Mock certification overview.',
          skills: ['Cloud Testing'],
        },
      ],
    }

    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockEducationData),
      })
    ) as jest.Mock

    render(<Credentials />)

    // Wait for the component to render the mocked data
    const degreeElement = await screen.findByText(/University of Mocking/i)
    const certElement = await screen.findByText(/Mock Certified Developer/i)

    expect(degreeElement).toBeInTheDocument()
    expect(screen.getByText('Aug 2017 - May 2021')).toBeInTheDocument()
    expect(screen.getByText("Dean's List")).toBeInTheDocument()
    expect(screen.getByText('View coursework')).toBeInTheDocument()
    expect(certElement).toBeInTheDocument()

    // Degree card should expose heading semantics and open the degree modal
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: 'Bachelor of Science in Computer Science',
      })
    ).toBeInTheDocument()
    const degreeButton = screen.getByRole('button', {
      name: /View coursework for Bachelor of Science in Computer Science/i,
    })
    fireEvent.click(degreeButton)
    expect(await screen.findByRole('dialog')).toBeInTheDocument()

    // Close degree modal
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    // Cert badge should be clickable, open the certification modal, and close cleanly
    const certButton = screen.getByRole('button', {
      name: /View details for Mock Certified Developer from Mocking Inc\./i,
    })
    fireEvent.click(certButton)
    expect(await screen.findByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText('Mock certification overview.')).toBeInTheDocument()
    expect(screen.getByText('Cloud Testing')).toBeInTheDocument()

    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('renders an error message and supports retry when fetch fails', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    try {
      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: false,
          status: 500,
          json: () => Promise.resolve({}),
        })
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve({ degrees: [], certs: [] }),
        })

      render(<Credentials />)

      const alert = await screen.findByRole('alert')
      expect(alert).toHaveTextContent(/Failed to load education data/i)

      fireEvent.click(screen.getByRole('button', { name: /retry/i }))
      expect(
        await screen.findByRole('heading', { name: /education/i })
      ).toBeInTheDocument()
      expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    } finally {
      consoleSpy.mockRestore()
    }
  })

  it('shows an error alert when API returns malformed payload', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    try {
      global.fetch = jest.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ unexpected: true }),
        })
      ) as jest.Mock

      render(<Credentials />)

      const alert = await screen.findByRole('alert')
      expect(alert).toHaveTextContent(/Failed to load education data/i)
    } finally {
      consoleSpy.mockRestore()
    }
  })

  it('aborts in-flight fetch on unmount', () => {
    const abortSpy = jest.spyOn(AbortController.prototype, 'abort')
    global.fetch = jest.fn(() => new Promise(() => {})) as jest.Mock

    const { unmount } = render(<Credentials />)
    unmount()

    expect(abortSpy).toHaveBeenCalledTimes(1)
    abortSpy.mockRestore()
  })

  it('renders degrees without honors cleanly when awards array is empty', () => {
    const initialData: EducationData = {
      degrees: [
        {
          schoolName: 'State University',
          title: 'Master of Business Administration',
          subtitle: 'Concentrating in Finance',
          date: 'May 2023 - Aug 2024',
          schoolLink: 'https://www.state.edu',
          photo: mtsucampus,
          awards: [],
          courses: [],
        },
      ],
      certs: [],
    }

    render(<Credentials initialData={initialData} />)

    expect(
      screen.getByRole('heading', {
        level: 3,
        name: 'Master of Business Administration',
      })
    ).toBeInTheDocument()
    expect(screen.getByText('Concentrating in Finance')).toBeInTheDocument()
    expect(global.fetch).not.toHaveBeenCalled()
  })

  it('caps degree card honors to the primary award plus an overflow count while showing all honors in the modal', async () => {
    const initialData: EducationData = {
      degrees: [
        {
          schoolName: 'State University',
          title: 'Bachelor of Science in Computer Science',
          subtitle: 'Minoring in Mathematics',
          date: 'Aug 2017 - May 2021',
          schoolLink: 'https://www.state.edu',
          photo: mtsucampus,
          awards: [
            'Summa Cum Laude',
            'University Honors with Distinction',
            "Accelerated Bachelor's to Master's Program",
          ],
          courses: [],
        },
      ],
      certs: [],
    }

    render(<Credentials initialData={initialData} />)

    expect(screen.getByText('Summa Cum Laude')).toBeInTheDocument()
    expect(screen.getByText('+2 more')).toBeInTheDocument()
    expect(
      screen.queryByText('University Honors with Distinction')
    ).not.toBeInTheDocument()
    expect(
      screen.queryByText("Accelerated Bachelor's to Master's Program")
    ).not.toBeInTheDocument()

    fireEvent.click(
      screen.getByRole('button', {
        name: /View coursework for Bachelor of Science in Computer Science/i,
      })
    )

    const dialog = await screen.findByRole('dialog')
    expect(dialog).toBeInTheDocument()
    expect(
      screen.getByText('University Honors with Distinction')
    ).toBeInTheDocument()
    expect(
      screen.getByText("Accelerated Bachelor's to Master's Program")
    ).toBeInTheDocument()
  })
})
