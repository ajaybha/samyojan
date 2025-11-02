'use client'
import { useState } from 'react'
import { ChevronLeft, Sliders, X } from 'lucide-react'
import { ComponentInstance } from '@/src/lib/types'

interface ScoringComponentCardProps {
  component: ComponentInstance
  onUpdate: (id: number, updates: Partial<ComponentInstance>) => void
  onRemove: (id: number) => void
}

export default function ScoringComponentCard({ component, onUpdate, onRemove }: ScoringComponentCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
    const { details, type, weight, transform, params } = component;

    return (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <span className="p-2 bg-blue-50 text-blue-600 rounded-full"><details.icon size={18} /></span>
                    <span className="font-semibold">{details.name}</span>
                    <span className={`px-2 py-0.5 text-xs rounded-full ${type === 'scorer' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}`}>{type}</span>
                </div>
                <div className="flex items-center gap-3">
                    {type === 'scorer' && <span className="text-sm text-gray-600">Weight: {weight}</span>}
                    <button onClick={() => setIsExpanded(!isExpanded)} className="p-1 text-gray-500 hover:text-gray-800">
                        {isExpanded ? <ChevronLeft size={18} /> : <Sliders size={18} />}
                    </button>
                    <button onClick={() => onRemove(component.id)} className="p-1 text-gray-400 hover:text-red-600">
                        <X size={18} />
                    </button>
                </div>
            </div>
            {isExpanded && (
                <div className="p-4 border-t border-gray-200 bg-gray-50 space-y-4">
                    <div className="flex items-center gap-4">
                        <label className="text-sm font-medium">Type:</label>
                        <button onClick={() => onUpdate(component.id, { type: 'scorer' })} className={`px-3 py-1 rounded-full text-sm ${type === 'scorer' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>Scorer</button>
                        <button onClick={() => onUpdate(component.id, { type: 'filter' })} className={`px-3 py-1 rounded-full text-sm ${type === 'filter' ? 'bg-yellow-500 text-white' : 'bg-gray-200'}`}>Filter</button>
                    </div>
                    {type === 'scorer' && (
                        <>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Weight: {weight}</label>
                                <input 
                                    type="range" 
                                    min="0" 
                                    max="1" 
                                    step="0.05" 
                                    value={weight} 
                                    onChange={(e) => onUpdate(component.id, { weight: parseFloat(e.target.value) })}
                                    className="w-full"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Transform:</label>
                                <select 
                                    value={transform} 
                                    onChange={(e) => onUpdate(component.id, { transform: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded-md"
                                >
                                    <option value="sigmoid">Sigmoid</option>
                                    <option value="reverse_sigmoid">Reverse Sigmoid</option>
                                    <option value="step">Step</option>
                                    <option value="double_sigmoid">Double Sigmoid</option>
                                    <option value="none">None (Raw Value)</option>
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">{transform.includes('reverse') ? 'High (Good)' : 'Low (Bad)'}</label>
                                    <input 
                                        type="number" 
                                        step="0.1"
                                        value={params.low} 
                                        onChange={(e) => onUpdate(component.id, { params: { ...params, low: parseFloat(e.target.value) || 0 } })}
                                        className="w-full p-2 border border-gray-300 rounded-md" 
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">{transform.includes('reverse') ? 'Low (Bad)' : 'High (Good)'}</label>
                                    <input 
                                        type="number" 
                                        step="0.1"
                                        value={params.high} 
                                        onChange={(e) => onUpdate(component.id, { params: { ...params, high: parseFloat(e.target.value) || 0 } })}
                                        className="w-full p-2 border border-gray-300 rounded-md"
                                    />
                                </div>
                            </div>
                        </>
                    )}
                </div>
            )}
        </div>
    );
}