---
name: add-credential
description: >-
  Use this skill when adding or updating an academic degree, coursework list,
  or professional certification (`src/data/education-degrees.ts`,
  `src/data/education-certs.ts`, and `public/credentials/`).
---

# Add or Update a Degree or Certification

Follow these steps to keep credential data, images, and UI mappings synchronized:

1. **Add static assets under `public/credentials/`**:
   - Place campus photos and certificate badges/logos (`.webp`) in `public/credentials/`.
2. **Update data and static image imports in `src/data/` and `src/config/site.ts`**:
   - For degrees/coursework, import the campus photo (`@public/credentials/...`) in `src/data/education-degrees.ts` and add or update the `Degree` entry (`schoolName`, `schoolLink`, `title`, `subtitle`, optional `date`, `photo`, `awards`, `courses` with `CourseType.Core`, `CourseType.Concentration`, or `CourseType.SupportCourses`). Use `https://` URLs for `schoolLink`, and update `siteConfig.alumniOf` in `src/config/site.ts` if adding a new institution.
   - For certifications, import the badge/logo (`@public/credentials/...`) in `src/data/education-certs.ts` and add or update the `Cert` entry (`name`, `org`, `icon`, `iconType`: `IconType.Badge` or `IconType.Logo`, plus optional `description`, `skills`, `issueDate`, `expirationDate`, `credentialId`, `credentialUrl`, and `programUrl` using `https://` URLs).
3. **Verify**:
   - Ensure `<Image quality={...} />` uses `[25, 50, 75, 100]` if specified (`next.config.ts`), and check `__tests__/credentials.test.tsx` and `__tests__/resume-page.test.tsx` (degrees and certs also render on `/resume`).
   - Run `npm run check` (`format:check`, `typecheck`, `lint`, and `test:coverage`).
