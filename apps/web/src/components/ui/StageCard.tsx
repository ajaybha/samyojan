'use client'
import { useState } from 'react'
import { PlusCircle, XCircle, Sigma } from 'lucide-react'
import { Stage, ScoringComponent } from '@/src/lib/types'
import ScoringComponentCard from './ScoringComponentCard'
import AddComponentModal from '../modals/AddComponentModal'

interface StageCardProps {
  stage: Stage
  onUpdate: (id: number, updates: Partial<Stage>) => void
  onRemove: (id: number) => void
  isLastStage: boolean
}

export default function StageCard({ stage, onUpdate, onRemove, isLastStage }: StageCardProps) {
    const [isAddComponentModalOpen, setIsAddComponentModalOpen] = useState(false);
    
    const addComponent = (componentDetails) => {
        const newComponent = {
            id: stage.components.length + 1,
            details: componentDetails,
            type: 'scorer',
            weight: 0.5,
            transform: 'sigmoid',
            params: { high: 1, low: 0 }
        };
        onUpdate(stage.id, { components: [...stage.components, newComponent] });
    };

    const updateComponent = (componentId, updatedProps) => {
        onUpdate(stage.id, {
            components: stage.components.map(c => c.id === componentId ? { ...c, ...updatedProps } : c)
        });
    };

    const removeComponent = (componentId) => {
        onUpdate(stage.id, {
            components: stage.components.filter(c => c.id !== componentId)
        });
    };

    return (
        <div className="border border-gray-300 rounded-xl">
            <div className="bg-gray-50 p-4 flex justify-between items-center rounded-t-xl">
                <input 
                    type="text" 
                    value={stage.name} 
                    onChange={(e) => onUpdate(stage.id, { name: e.target.value })}
                    className="text-lg font-semibold bg-transparent focus:outline-none focus:ring-1 focus:ring-blue-500 rounded-md -ml-1 px-1"
                />
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Steps:</label>
                        <input 
                            type="number" 
                            value={stage.steps} 
                            onChange={(e) => onUpdate(stage.id, { steps: parseInt(e.target.value, 10) || 0 })}
                            className="w-20 p-1 border border-gray-300 rounded-md" 
                        />
                    </div>
                    <button onClick={() => onRemove(stage.id)} className="text-gray-400 hover:text-red-600">
                        <XCircle size={18} />
                    </button>
                </div>
            </div>

            <div className="p-4 space-y-3">
                {stage.components.map(comp => (
                    <ScoringComponentCard 
                        key={comp.id} 
                        component={comp} 
                        onUpdate={updateComponent} 
                        onRemove={removeComponent} 
                    />
                ))}
                <button onClick={() => setIsAddComponentModalOpen(true)} className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 border-2 border-dashed border-blue-300">
                    <PlusCircle size={18} />
                    Add Scoring Component
                </button>
            </div>

            <div className="bg-gray-50 p-4 flex justify-between items-center rounded-b-xl border-t">
                <div className="flex items-center gap-2">
                    <Sigma size={16} className="text-gray-600"/>
                    <label className="text-sm font-medium text-gray-700">Aggregation:</label>
                    <select 
                        value={stage.aggregation} 
                        onChange={(e) => onUpdate(stage.id, { aggregation: e.target.value })}
                        className="p-1 border border-gray-300 rounded-md bg-white"
                    >
                        <option value="arithmetic">Weighted Arithmetic Mean</option>
                        <option value="geometric">Weighted Geometric Mean</option>
                    </select>
                </div>
            </div>

            {isAddComponentModalOpen && (
                <AddComponentModal 
                    onClose={() => setIsAddComponentModalOpen(false)}
                    onSelect={addComponent}
                />
            )}
        </div>
    );

}