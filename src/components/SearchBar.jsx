import React from 'react'

export default function SearchBar({ value, onChange, placeholder = 'Search images...' }) {
  return (
    <div className="w-full max-w-3xl mx-auto px-4">
      <div className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm">
        <input
          className="flex-1 outline-none text-sm placeholder-gray-400"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <button
          onClick={() => onChange('')}
          className="text-sm text-gray-500 hover:text-gray-700"
          title="Clear"
        >
          Clear
        </button>
      </div>
    </div>
  )
}
