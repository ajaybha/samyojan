'use client'
import { useState } from 'react'
import { X, Search } from 'lucide-react'
import { Dataset } from '@/src/lib/types'
import { mockDatasets } from '@/src/lib/mockData'

interface DatasetModalProps {
  onClose: () => void
  onSelect: (dataset: Dataset | Dataset[]) => void
  selectionMode?: 'single' | 'multiple'
}

export default function DatasetModal({ onClose, onSelect, selectionMode = 'multiple' }: DatasetModalProps) {
  const [selected, setSelected] = useState([]);
    const [search, setSearch] = useState('');

    const filteredDatasets = mockDatasets.filter(d => 
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.type.toLowerCase().includes(search.toLowerCase())
    );

    const toggleDataset = (dataset) => {
        if (selectionMode === 'single') {
            setSelected([dataset]);
        } else {
            setSelected(prev => 
                prev.find(d => d.id === dataset.id) 
                ? prev.filter(d => d.id !== dataset.id) 
                : [...prev, dataset]
            );
        }
    };
    
    const handleDone = () => {
        if (selectionMode === 'single') {
            onSelect(selected[0]);
        } else {
            // Future: onSelect(selected) for multi-select
            onClose(); 
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl transform transition-all">
                <div className="flex justify-between items-center p-6 border-b">
                    <h3 className="text-xl font-semibold">Select Datasets</h3>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100"><X size={20}/></button>
                </div>
                <div className="p-6 max-h-[60vh] overflow-y-auto">
                    <div className="mb-4 relative">
                        <input 
                            type="text" 
                            placeholder="Search datasets..." 
                            className="w-full p-2 pl-10 border rounded-md"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20}/>
                    </div>
                    <ul className="space-y-2">
                        {filteredDatasets.map(d => (
                             <li key={d.id} onClick={() => toggleDataset(d)} className={`p-3 border rounded-md flex items-center justify-between cursor-pointer ${selected.find(s => s.id === d.id) ? 'bg-blue-50 border-blue-300' : 'hover:bg-gray-50'}`}>
                                <div>
                                    <p className="font-semibold">{d.name}</p>
                                    <p className="text-sm text-gray-500">{d.type} - {d.records} records</p>
                                </div>
                                {selectionMode === 'multiple' ? (
                                    <input type="checkbox" readOnly checked={!!selected.find(s => s.id === d.id)} className="form-checkbox h-5 w-5 text-blue-600 rounded"/>
                                ) : (
                                    <input type="radio" readOnly checked={!!selected.find(s => s.id === d.id)} className="form-radio h-5 w-5 text-blue-600"/>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
                 <div className="flex justify-end p-6 border-t">
                    <button onClick={handleDone} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Done</button>
                </div>
            </div>
        </div>
    );
}