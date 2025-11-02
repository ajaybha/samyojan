'use client'
import { useState } from 'react'
import { PlusCircle, Search, Trash2 } from 'lucide-react'
import { mockScoringCatalog } from '@/src/lib/mockData'
import AddNewComponentModal from '../modals/AddNewComponentModal'

export default function ScoringComponentCatalog() {
  
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [search, setSearch] = useState('');
    
    const filteredCatalog = mockScoringCatalog.filter(c => 
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.group.toLowerCase().includes(search.toLowerCase()) ||
        (c.type && c.type.toLowerCase().includes(search.toLowerCase()))
    );

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Scoring Component Catalog</h1>
                <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    <PlusCircle size={18} />
                    Add New Component
                </button>
            </div>

            <div className="mb-6 relative">
                <input 
                    type="text" 
                    placeholder="Search components by name, group, or type..." 
                    className="w-full p-3 pl-10 border rounded-lg"
                    onChange={(e) => setSearch(e.target.value)}
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20}/>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCatalog.map(comp => (
                    <div key={comp.id} className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 flex flex-col">
                        <div className="flex items-center gap-4 mb-3">
                            <span className="p-3 bg-blue-50 text-blue-600 rounded-full"><comp.icon size={24} /></span>
                            <div>
                                <h3 className="font-semibold text-lg">{comp.name}</h3>
                                <p className="text-sm text-gray-500">{comp.group}</p>
                            </div>
                        </div>
                        <p className="text-sm text-gray-600 flex-1">
                            {comp.custom ? `A custom component added via ${comp.type}.` : 'A built-in scoring component.'}
                        </p>
                        <div className="mt-4 flex gap-2">
                            {comp.custom ? (
                                <button className="text-sm text-blue-600 p-2 rounded-md hover:bg-blue-50 w-full">Configure</button>
                            ) : (
                                <span className="text-sm text-gray-400 p-2">Built-in</span>
                            )}
                            <button className="text-sm text-red-600 p-2 rounded-md hover:bg-red-50">
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && <AddNewComponentModal onClose={() => setIsModalOpen(false)} />}
        </div>
    );
}