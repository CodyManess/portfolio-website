import Intro from '@/components/sections/intro/intro'
import Experience from '@/components/sections/experience'
import Credentials from '@/components/sections/credentials/credentials'
import Projects from '@/components/sections/projects/projects'
import About from '@/components/sections/about'
import { PortfolioLinkProvider } from '@/components/shared/portfolio-link-context'
import { getPersonSchema, serializeJsonLd } from '@/config/site'
import { certs } from '@/data/education-certs'
import { degrees } from '@/data/education-degrees'
import { roles } from '@/data/experience'
import projects from '@/data/projects'
import {
  enrichProjectsWithRoles,
  enrichRolesWithProjects,
} from '@/data/cross-links'

const initialRoles = enrichRolesWithProjects(roles, projects)
const initialEducation = { degrees, certs }
const initialProjects = enrichProjectsWithRoles(projects, roles)

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(getPersonSchema()),
        }}
      />
      <PortfolioLinkProvider>
        <Intro />

        <About />

        <Experience initialRoles={initialRoles} />

        <Credentials initialData={initialEducation} />

        <Projects initialProjects={initialProjects} />
      </PortfolioLinkProvider>
    </main>
  )
}
