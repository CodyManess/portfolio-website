import { render, screen, fireEvent } from '@testing-library/react'
import ProjectCard from '@/components/sections/projects/project-card'
import type { Project } from '@/types/project'

describe('ProjectCard Component', () => {
  const mockProject: Project = {
    title: 'Test Project',
    description: 'This is a description preview for the test project.',
    link: 'https://example.com',
    achievements: ['Achievement 1', 'Achievement 2'],
    tools: [{ title: 'React', iconName: 'SiReact', iconColor: '#61DBFB' }],
  }

  const mockInternalProject: Project = {
    title: 'Internal Tool Project',
    description: 'An internal tool without public link or achievements.',
    achievements: [],
    tools: [{ title: 'Kotlin', iconName: 'SiKotlin', iconColor: '#0095D5' }],
  }

  it('renders project card with title, description, link status, and achievements badge', () => {
    render(<ProjectCard {...mockProject} />)

    expect(screen.getByText('Test Project')).toBeInTheDocument()
    expect(
      screen.getByText('This is a description preview for the test project.')
    ).toBeInTheDocument()
    expect(screen.getByText(/Live Project/i)).toBeInTheDocument()
    expect(screen.getByText(/2 Highlights/i)).toBeInTheDocument()
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('View details')).toBeInTheDocument()
  })

  it('renders internal tool label when project has no public link', () => {
    render(<ProjectCard {...mockInternalProject} />)

    expect(screen.getByText('Internal Tool Project')).toBeInTheDocument()
    expect(screen.getByText('Internal Tool')).toBeInTheDocument()
    expect(screen.queryByText(/Highlights/i)).not.toBeInTheDocument()
  })

  it('renders associated company names when relatedRoles are provided', () => {
    const projectWithRoles: Project = {
      ...mockInternalProject,
      relatedRoles: [
        {
          id: 'cigna-tecdp-lead-advisor',
          title: 'TECDP Lead Advisor',
          companyName: 'The Cigna Group',
          date: 'Jun 2023 - Mar 2024',
        },
        {
          id: 'cigna-tecdp-senior-advisor',
          title: 'TECDP Senior Advisor',
          companyName: 'The Cigna Group',
          date: 'Jun 2021 - Jun 2023',
        },
      ],
    }

    render(<ProjectCard {...projectWithRoles} />)

    expect(screen.getByText('The Cigna Group')).toBeInTheDocument()
  })

  it('opens modal on click', async () => {
    render(<ProjectCard {...mockProject} />)

    expect(
      screen.getByRole('heading', { level: 3, name: 'Test Project' })
    ).toBeInTheDocument()

    const cardTrigger = screen.getByRole('button', {
      name: /View details for Test Project/i,
    })
    fireEvent.click(cardTrigger)

    // Modal should open and show the project title in Dialog
    expect(await screen.findByRole('dialog')).toBeInTheDocument()
  })

  it('uses a native button trigger that preserves card heading semantics and closes cleanly', async () => {
    render(<ProjectCard {...mockProject} />)

    const cardTrigger = screen.getByRole('button', {
      name: /View details for Test Project/i,
    })
    expect(cardTrigger.tagName).toBe('BUTTON')
    expect(cardTrigger).toHaveAttribute('type', 'button')

    fireEvent.click(cardTrigger)
    expect(await screen.findByRole('dialog')).toBeInTheDocument()

    const closeButton = screen.getAllByRole('button', { name: /close/i })[0]
    expect(closeButton).toBeInTheDocument()
    if (!closeButton) return
    fireEvent.click(closeButton)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
