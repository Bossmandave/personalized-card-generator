import React from 'react'

export default function ImageGrid({ images = [], onSelect, selectedId }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 max-w-6xl mx-auto">
      {images.map((img) => (
        <div
          key={img.id}
          className={`relative rounded-xl overflow-hidden cursor-pointer transform transition-all duration-150 ${selectedId === img.id ? 'ring-4 ring-blue-300' : 'hover:scale-105'}`}
          onClick={() => onSelect(img)}
        >
          <img
            src={img.urls.small}
            alt={img.alt_description || 'unsplash image'}
            className="w-full h-48 object-cover"
            loading="lazy"
          />
          <div className="absolute left-2 bottom-2 bg-black bg-opacity-40 text-white text-xs px-2 py-1 rounded">
            {img.user?.name || 'Unknown'}
          </div>
        </div>
      ))}
    </div>
  )
}
