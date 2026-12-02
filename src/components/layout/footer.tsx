import Link from 'next/link'
import { FaFileLines } from 'react-icons/fa6'
import ContactMe from '@/components/shared/contact-me'
import { siteConfig } from '@/config/site'

const currentYear = new Date().getFullYear()

const Footer = () => {
  // Extra bottom padding on mobile keeps content clear of the fixed BottomNav
  return (
    <footer className="border-t border-white/10 bg-footer pt-16 pb-28 text-center text-slate-400 sm:pb-10 print:hidden">
      <div className="container mx-auto mb-12 flex flex-col items-center gap-6 px-4 lg:px-6">
        <h2 className="text-3xl font-semibold text-white md:text-4xl">
          Thank you for visiting!
        </h2>
        <p className="mx-auto max-w-xl text-base/relaxed text-balance text-slate-400 md:text-lg">
          Feel free to reach out to me through email or my socials below.
          I&apos;m always open to discussing new projects, creative ideas or
          opportunities to be part of your vision.
        </p>

        <div className="mt-2 w-full">
          <ContactMe surface="dark" />
        </div>

        <Link
          href="/resume"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/20 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-footer focus-visible:outline-none motion-reduce:hover:translate-y-0"
        >
          <FaFileLines className="size-3.5 shrink-0" aria-hidden="true" />
          <span>Printable Resume</span>
        </Link>
      </div>

      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 text-xs text-slate-400 md:flex-row">
          <div className="text-center md:text-left">
            <p className="mb-2">
              Built by {siteConfig.name} using Next.js, Tailwind CSS, and
              TypeScript.
            </p>
            <p>Please consider supporting open source projects.</p>
          </div>
          <div className="text-center md:text-right">
            <p className="mb-2">
              Copyright © {currentYear} {siteConfig.name}
            </p>
            <p>Various trademarks held by their respective owners.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
