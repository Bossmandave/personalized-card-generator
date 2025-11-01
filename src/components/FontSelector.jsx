import React from 'react'

import { FONT_OPTIONS } from '../constants/fonts'

export default function FontSelector({ value, onChange }) {
  return (
    <div className="flex gap-3 items-center">
      <label className="text-sm text-gray-700">Font</label>
      <select className="p-2 rounded bg-white text-sm" value={value} onChange={(e) => onChange(e.target.value)}>
        {FONT_OPTIONS.map((f) => (
          <option key={f.id} value={f.id}>{f.label}</option>
        ))}
      </select>
    </div>
  )
}

