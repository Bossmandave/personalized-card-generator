import React from 'react'

export default function Pagination({ page, totalPages, onPageChange }) {
  if (!totalPages || totalPages <= 1) return null
  return (
    <div className="flex items-center gap-3 justify-center my-4">
      <button
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="px-3 py-1 rounded bg-white shadow-sm disabled:opacity-50"
      >
        Prev
      </button>
      <div className="text-sm text-gray-600">
        Page {page} of {totalPages}
      </div>
      <button
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className="px-3 py-1 rounded bg-white shadow-sm disabled:opacity-50"
      >
        Next
      </button>
    </div>
  )
}
