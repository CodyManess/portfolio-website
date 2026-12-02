import {
  dynamic as educationDynamic,
  GET as getEducation,
} from '@/app/api/education/route'
import {
  dynamic as experienceDynamic,
  GET as getExperience,
} from '@/app/api/experience/route'
import {
  dynamic as projectsDynamic,
  GET as getProjects,
} from '@/app/api/projects/route'
import { siteConfig } from '@/config/site'
import { mediaLinks } from '@/data/about'
import { certs } from '@/data/education-certs'
import { degrees } from '@/data/education-degrees'
import { roles, extendedRoles } from '@/data/experience'
import { socialLinks } from '@/data/links'
import projects from '@/data/projects'
import Tools, { skillGroups } from '@/data/tools'
import {
  enrichProjectsWithRoles,
  enrichRolesWithProjects,
  roleProjectRelations,
} from '@/data/cross-links'
import { getSafeExternalUrl } from '@/lib/utils'

jest.mock('next/server', () => ({
  NextResponse: {
    json: (body: unknown) => ({
      status: 200,
      json: () => Promise.resolve(body),
    }),
  },
}))

describe('Static API Route Handlers', () => {
  it('exports force-static dynamic config for every API route', () => {
    expect(educationDynamic).toBe('force-static')
    expect(experienceDynamic).toBe('force-static')
    expect(projectsDynamic).toBe('force-static')
  })

  it('returns education certs and degrees payload', async () => {
    const response = getEducation()
    const payload = (await response.json()) as {
      certs: typeof certs
      degrees: typeof degrees
    }

    expect(response.status).toBe(200)
    expect(payload.certs).toEqual(certs)
    expect(payload.degrees).toEqual(degrees)
  })

  it('returns experience roles and extendedRoles payload', async () => {
    const response = getExperience()
    const payload = (await response.json()) as {
      roles: ReturnType<typeof enrichRolesWithProjects>
      extendedRoles: typeof extendedRoles
    }

    expect(response.status).toBe(200)
    expect(payload.roles).toEqual(enrichRolesWithProjects(roles, projects))
    expect(payload.extendedRoles).toEqual(extendedRoles)
  })

  it('returns projects array payload', async () => {
    const response = getProjects()
    const payload = (await response.json()) as ReturnType<
      typeof enrichProjectsWithRoles
    >

    expect(response.status).toBe(200)
    expect(payload).toEqual(enrichProjectsWithRoles(projects, roles))
  })

  it('maintains valid bidirectional cross-link references between roles and projects', () => {
    const rawRoleIds = roles.map((role) => role.id).filter(Boolean)
    const rawProjectIds = projects.map((project) => project.id).filter(Boolean)
    const roleIds = new Set(rawRoleIds)
    const projectIds = new Set(rawProjectIds)

    expect(roleIds.size).toBe(rawRoleIds.length)
    expect(projectIds.size).toBe(rawProjectIds.length)

    const seenRelationRoleIds = new Set<string>()
    for (const relation of roleProjectRelations) {
      expect(roleIds.has(relation.roleId)).toBe(true)
      expect(seenRelationRoleIds.has(relation.roleId)).toBe(false)
      seenRelationRoleIds.add(relation.roleId)

      expect(new Set(relation.projectIds).size).toBe(relation.projectIds.length)
      for (const projectId of relation.projectIds) {
        expect(projectIds.has(projectId)).toBe(true)
      }
    }

    const enrichedRoles = enrichRolesWithProjects(roles, projects)
    const enrichedProjects = enrichProjectsWithRoles(projects, roles)

    const roleProjectPairs = new Set(
      enrichedRoles.flatMap((role) =>
        (role.relatedProjects ?? []).map((proj) => `${role.id}:${proj.id}`)
      )
    )
    const projectRolePairs = new Set(
      enrichedProjects.flatMap((project) =>
        (project.relatedRoles ?? []).map((role) => `${role.id}:${project.id}`)
      )
    )
    expect(roleProjectPairs).toEqual(projectRolePairs)
  })

  it('uses safe https URLs across all site config and portfolio datasets', () => {
    const externalUrls = [
      siteConfig.url,
      ...siteConfig.alumniOf.map((school) => school.url),
      socialLinks.GitHub,
      socialLinks.LinkedIn,
      ...mediaLinks.map((media) => media.url),
      ...degrees.map((degree) => degree.schoolLink),
      ...certs.flatMap((cert) =>
        [cert.credentialUrl, cert.programUrl].filter((u): u is string =>
          Boolean(u)
        )
      ),
      ...projects.flatMap((project) => (project.link ? [project.link] : [])),
    ]

    for (const url of externalUrls) {
      expect(url.startsWith('https://')).toBe(true)
      expect(getSafeExternalUrl(url)).toBe(url)
    }
  })

  it('keeps skillGroups tool links synchronized with Tools and projects', () => {
    const usedProjectTools = new Set(
      projects.flatMap((project) => project.tools.map((tool) => tool.title))
    )
    const linkedSkillTools = new Set(
      skillGroups.flatMap((group) =>
        group.skills.flatMap((skill) => (skill.tool ? [skill.tool.title] : []))
      )
    )

    for (const tool of Object.values(Tools)) {
      expect(linkedSkillTools.has(tool.title)).toBe(true)
      expect(usedProjectTools.has(tool.title)).toBe(true)
    }

    for (const linkedTitle of linkedSkillTools) {
      expect(usedProjectTools.has(linkedTitle)).toBe(true)
    }
  })
})
