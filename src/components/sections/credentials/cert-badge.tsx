'use client'
import dynamic from 'next/dynamic'
import { useState } from 'react'
import Image from 'next/image'
import type { Cert } from '@/types/education'
import { IconType } from '@/types/education'

const CertModal = dynamic(() => import('./cert-modal'))

const preloadCertModal = () => {
  void import('./cert-modal')
}

/**
 * Interactive certification badge that opens a detail modal when clicked.
 * @param cert - The certification data object to display.
 */
const CertBadge = (cert: Cert) => {
  const { icon, iconType, name, org } = cert

  const [open, setOpen] = useState(false)
  const [hasOpened, setHasOpened] = useState(false)

  const handleOpen = () => {
    setHasOpened(true)
    setOpen(true)
  }
  const handleClose = () => setOpen(false)

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        onPointerEnter={preloadCertModal}
        onFocus={preloadCertModal}
        aria-label={`View details for ${name} from ${org}`}
        className="group flex size-40 cursor-pointer items-center justify-center rounded-full transition-all duration-300 ease-out hover:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-section focus-visible:outline-none motion-reduce:hover:translate-y-0"
      >
        {iconType === IconType.Badge ? (
          <Image
            src={icon}
            alt=""
            width={160}
            height={160}
            sizes="160px"
            className="size-40 object-contain drop-shadow-md transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-xl motion-reduce:group-hover:scale-100"
          />
        ) : (
          <span className="flex size-40 flex-col items-center justify-center overflow-hidden rounded-full border border-white/20 bg-linear-to-br from-brand-dark to-primary p-4 text-center text-white shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:border-white/40 group-hover:shadow-xl motion-reduce:group-hover:scale-100">
            <span className="mb-1 flex size-14 shrink-0 items-center justify-center">
              <Image
                src={icon}
                alt=""
                width={56}
                height={56}
                sizes="56px"
                className="size-full object-contain"
              />
            </span>
            <span className="mb-1 line-clamp-2 block text-xs/tight font-semibold text-balance">
              {name}
            </span>
            <span className="line-clamp-1 block text-2xs font-bold text-white/95">
              {org}
            </span>
          </span>
        )}
      </button>

      {hasOpened ? (
        <CertModal cert={cert} open={open} handleClose={handleClose} />
      ) : null}
    </>
  )
}

export default CertBadge
