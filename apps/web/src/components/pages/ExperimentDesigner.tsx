'use client'
import { useState, useEffect } from 'react'
import { PlusCircle } from 'lucide-react'
import { Stage, Dataset } from '@/src/lib/types'
import { defaultLinkerStages, defaultDeNovoStages } from '@/src/lib/mockData'
import GeneratorSelector from '../ui/GeneratorSelector'
import StageCard from '../ui/StageCard'
import DatasetModalButton from '../ui/DatasetModalButton'

export default function ExperimentDesigner() {
  
    const [generator, setGenerator] = useState('LinkInvent');
    const [stages, setStages] = useState(defaultLinkerStages);
    const [isTlEnabled, setIsTlEnabled] = useState(false);
    const [tlActives, setTlActives] = useState(null);

    React.useEffect(() => {
        // This is the "Smart Default" logic
        if (generator === 'LinkInvent') {
            setStages(defaultLinkerStages);
        } else if (generator === 'Reinvent') {
            setStages(defaultDeNovoStages);
        } else {
            setStages([ { id: 1, name: 'Stage 1', aggregation: 'arithmetic', steps: 500, components: [] } ]);
        }
    }, [generator]);

    const addStage = () => {
        const newStage = {
            id: stages.length + 1,
            name: `Stage ${stages.length + 1}`,
            aggregation: 'arithmetic',
            steps: 100,
            components: []
        };
        setStages([...stages, newStage]);
    };

    const removeStage = (stageId) => {
        setStages(stages.filter(s => s.id !== stageId));
    };

    const updateStage = (stageId, updatedProps) => {
        setStages(stages.map(s => s.id === stageId ? { ...s, ...updatedProps } : s));
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Design a New Experiment</h1>
                <div className="flex gap-4">
                    <button className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">Save Draft</button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Run Experiment</button>
                </div>
            </div>

            {/* Card 1: Experiment Setup */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-8">
                <h2 className="text-xl font-semibold mb-6">1. Setup</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Experiment Name</label>
                        <input type="text" placeholder="e.g., PROTAC Linker Generation v3" className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Generator Model</label>
                        <GeneratorSelector selected={generator} onSelect={setGenerator} />
                    </div>
                </div>
            </div>

            {/* Card 2: Transfer Learning */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-8">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">2. Transfer Learning (Optional)</h2>
                    <label className="flex items-center cursor-pointer">
                        <span className="mr-3 text-sm font-medium text-gray-900">{isTlEnabled ? 'Enabled' : 'Disabled'}</span>
                        <div className="relative">
                            <input type="checkbox" checked={isTlEnabled} onChange={() => setIsTlEnabled(!isTlEnabled)} className="sr-only peer" />
                            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:bg-blue-600"></div>
                            <div className="absolute top-0.5 left-[2px] w-5 h-5 bg-white rounded-full transition-all peer-checked:translate-x-full"></div>
                        </div>
                    </label>
                </div>
                {isTlEnabled && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Actives Dataset</label>
                            <DatasetModalButton onSelect={setTlActives} selectedDataset={tlActives} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Training Epochs</label>
                            <input type="number" defaultValue="10" className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                    </div>
                )}
            </div>

            {/* Card 3: Staged Scoring Workflow */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <h2 className="text-xl font-semibold mb-6">3. Staged Scoring Workflow (Curriculum Learning)</h2>
                <div className="space-y-6">
                    {stages.map((stage, index) => (
                        <StageCard 
                            key={stage.id} 
                            stage={stage} 
                            onUpdate={updateStage} 
                            onRemove={removeStage} 
                            isLastStage={index === stages.length - 1}
                        />
                    ))}
                    <button onClick={addStage} className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 border-2 border-dashed border-gray-300">
                        <PlusCircle size={18} />
                        Add New Stage
                    </button>
                </div>
            </div>
        </div>
    );
}