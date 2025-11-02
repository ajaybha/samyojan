'use client'

import { useState } from 'react'
import { X, Search } from 'lucide-react'
import { mockAvailableScoringComponents } from '@/src/lib/mockData'
import { ScoringComponent } from '@/src/lib/types'

interface AddComponentModalProps {
  onClose: () => void
  onSelect: (component: ScoringComponent) => void
}

export default function AddComponentModal({ onClose, onSelect }: AddComponentModalProps) {
  const [search, setSearch] = useState('')
  const groups = [...new Set(mockAvailableScoringComponents.map(c => c.group))]

  const filteredComponents = mockAvailableScoringComponents.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl transform transition-all">
        <div className="flex justify-between items-center p-6 border-b">
          <h3 className="text-xl font-semibold">Add Scoring Component</h3>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100">
            <X size={20}/>
          </button>
        </div>
        <div className="p-6">
          <div className="mb-4 relative">
            <input 
              type="text" 
              placeholder="Search components (e.g., QED, Docking...)" 
              className="w-full p-2 pl-10 border rounded-md"
              onChange={(e) => setSearch(e.target.value)}
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20}/>
          </div>
          <div className="max-h-[60vh] overflow-y-auto pr-2">
            {groups.map(group => {
              const componentsInGroup = filteredComponents.filter(c => c.group === group)
              if (componentsInGroup.length === 0) return null
              return (
                <div key={group} className="mb-4">
                  <h4 className="font-semibold text-gray-600 mb-2">{group}</h4>
                  <ul className="space-y-2">
                    {componentsInGroup.map(c => (
                      <li 
                        key={c.id} 
                        onClick={() => { onSelect(c); onClose(); }} 
                        className="p-3 border rounded-md flex items-center gap-3 cursor-pointer hover:bg-gray-50"
                      >
                        <span className="p-2 bg-blue-50 text-blue-600 rounded-full">
                          <c.icon size={18} />
                        </span>
                        <span className="font-medium">{c.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}