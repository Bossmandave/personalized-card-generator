import React, { useRef } from 'react'
import html2canvas from 'html2canvas'
import { FONT_OPTIONS } from '../constants/fonts'


function getFontFamily(id) {
  const f = FONT_OPTIONS.find((x) => x.id === id)
  return f ? f.css : 'Inter, system-ui, sans-serif'
}

export default function CardPreview({ image, name, fontId, color }) {
  const cardRef = useRef(null)

  async function handleDownload() {
    if (!cardRef.current) return
    // capture at device pixel ratio for better resolution
    const scale = 3
    const canvas = await html2canvas(cardRef.current, {
      useCORS: true,
      scale,
      backgroundColor: null,
      scrollY: -window.scrollY,
    })
    const link = document.createElement('a')
    link.download = `${(name || 'thankyou').replace(/\s+/g, '_')}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()

    canvas.toBlob((blob) => {
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${(name || 'thankyou').replace(/\s+/g, '_')}.png`

    // mobile fallback
    if (typeof link.download === 'undefined') {
      window.open(url, '_blank')
    } else {
      link.click()
    }

    URL.revokeObjectURL(url)
  }, 'image/png')
    
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        ref={cardRef}
        className="relative overflow-hidden rounded-2xl card-shadow"
        style={{
          width: 'min(44vmin, 400px)', // responsive; ensures it's at least 20% of screen on most viewports
          aspectRatio: '4 / 5',
          backgroundColor: '#f3f4f6',
        }}
      >
        {image ? (
          <img
            src={image.urls.regular}
            alt={image.alt_description || 'selected'}
            className="w-full h-full object-cover"
            crossOrigin="anonymous"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">No image</div>
        )}

        {/* Top text */}
        <div
          style={{
            fontFamily: getFontFamily(fontId),
          }}
          className="absolute top-4 left-4 right-4 text-center text-white text-3xl sm:text-4xl font-semibold drop-shadow-lg"
        >
          <span style={{ color }}>{/* color applied inline to preserve for download */}</span>
          <div style={{ color, WebkitTextStroke: '0px transparent' }} className="leading-tight">
            Thank You
          </div>
        </div>

        {/* Bottom name */}
        <div
          style={{ fontFamily: getFontFamily(fontId) }}
          className="absolute left-4 right-4 bottom-4 text-center text-white text-xl sm:text-2xl font-medium drop-shadow-lg"
        >
          <span style={{ color }}>{name || 'Your Name'}</span>
        </div>

        {/* dark gradient for legibility */}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black opacity-35" />
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleDownload}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Download Card
        </button>
      </div>
    </div>
  )
}
