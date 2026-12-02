import { ImageResponse } from 'next/og'

const ICON_SPECS = [
  {
    id: '32',
    size: { width: 32, height: 32 },
    fontSize: 15,
    letterSpacing: '-0.5px',
    borderRadius: '16px',
    padding: '2px',
  },
  {
    id: '192',
    size: { width: 192, height: 192 },
    fontSize: 90,
    letterSpacing: '-3px',
    borderRadius: '44px',
    padding: '0px',
  },
  {
    id: '512',
    size: { width: 512, height: 512 },
    fontSize: 240,
    letterSpacing: '-8px',
    borderRadius: '116px',
    padding: '0px',
  },
] as const

export function generateImageMetadata() {
  return ICON_SPECS.map(({ id, size }) => ({
    id,
    size,
    contentType: 'image/png',
  }))
}

// Image generation
export default async function Icon({ id }: { id: Promise<string | number> }) {
  const iconId = String(await id)
  const spec = ICON_SPECS.find((entry) => entry.id === iconId) ?? ICON_SPECS[0]

  return new ImageResponse(
    // ImageResponse JSX element
    <div
      style={{
        fontSize: spec.fontSize,
        fontWeight: 700,
        letterSpacing: spec.letterSpacing,
        background: 'linear-gradient(135deg, #196db2 0%, #007ab8 100%)',
        width: '100%',
        height: '100%',
        color: 'white',
        padding: spec.padding,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: spec.borderRadius,
      }}
    >
      CM
    </div>,
    // ImageResponse options
    {
      ...spec.size,
    }
  )
}
