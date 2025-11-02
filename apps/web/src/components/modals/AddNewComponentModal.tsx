'use client'

import { useState } from 'react'
import { X, Search } from 'lucide-react'

interface AddNewComponentModalProps {
  onClose: () => void
}

export default function AddNewComponentModal({ onClose }: AddNewComponentModalProps) {
     const [activeTab, setActiveTab] = useState('rest');

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl transform transition-all">
                <div className="flex justify-between items-center p-6 border-b">
                    <h3 className="text-xl font-semibold">Add New Component</h3>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100"><X size={20}/></button>
                </div>
                
                <div className="border-b border-gray-200">
                    <nav className="flex -mb-px p-6 gap-6">
                        <button onClick={() => setActiveTab('rest')} className={`py-2 px-1 border-b-2 ${activeTab === 'rest' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>REST API</button>
                        <button onClick={() => setActiveTab('python')} className={`py-2 px-1 border-b-2 ${activeTab === 'python' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>Python Package</button>
                        <button onClick={() => setActiveTab('tool')} className={`py-2 px-1 border-b-2 ${activeTab === 'tool' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>Commercial Tool</button>
                    </nav>
                </div>

                <div className="p-6 max-h-[60vh] overflow-y-auto">
                    {activeTab === 'rest' && (
                        <form className="space-y-4">
                            <p className="text-sm">Register a component that calls an external REST API for scoring.</p>
                            <div><label className="block text-sm font-medium">Component Name</label><input type="text" placeholder="Internal Tox Model" className="w-full p-2 border rounded-md"/></div>
                            <div><label className="block text-sm font-medium">API Endpoint URL</label><input type="text" placeholder="https://api.my-org.com/score/tox" className="w-full p-2 border rounded-md"/></div>
                            <div><label className="block text-sm font-medium">Request Template (JSON)</label><textarea rows="3" placeholder='{ "smiles": "{{SMILES}}" }' className="w-full p-2 border rounded-md font-mono text-sm"></textarea></div>
                            <div><label className="block text-sm font-medium">Response Path (e.g., result.score)</label><input type="text" placeholder="result.score" className="w-full p-2 border rounded-md"/></div>
                        </form>
                    )}
                    {activeTab === 'python' && (
                        <form className="space-y-4">
                            <p className="text-sm">Register a component from a Python package (e.g., from a private Git repo).</p>
                            <div><label className="block text-sm font-medium">Component Name</label><input type="text" placeholder="Custom SA Score" className="w-full p-2 border rounded-md"/></div>
                            <div><label className="block text-sm font-medium">Git Repo URL</label><input type="text" placeholder="git@github.com:my-org/my-scorer.git" className="w-full p-2 border rounded-md"/></div>
                            <div><label className="block text-sm font-medium">Package Name</label><input type="text" placeholder="my_scorer" className="w-full p-2 border rounded-md"/></div>
                            <div><label className="block text-sm font-medium">Function Name</label><input type="text" placeholder="my_scorer.calculate.run" className="w-full p-2 border rounded-md"/></div>
                        </form>
                    )}
                    {activeTab === 'tool' && (
                        <form className="space-y-4">
                            <p className="text-sm">Register a component that calls a local command-line tool (e.g., OpenEye).</p>
                            <div><label className="block text-sm font-medium">Component Name</label><input type="text" placeholder="OpenEye ROCS" className="w-full p-2 border rounded-md"/></div>
                            <div><label className="block text-sm font-medium">Executable Path</label><input type="text" placeholder="/opt/openeye/bin/rocs" className="w-full p-2 border rounded-md"/></div>
                            <div><label className="block text-sm font-medium">License Server</label><input type="text" placeholder="license.my-org.com:1234" className="w-full p-2 border rounded-md"/></div>
                            <div><label className="block text-sm font-medium">Command Template</label><input type="text" placeholder="rocs -query {{QUERY}} -db {{INPUT_SMILES}}" className="w-full p-2 border rounded-md"/></div>
                        </form>
                    )}
                </div>

                 <div className="flex justify-end p-6 border-t">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 mr-3">Cancel</button>
                    <button onClick={onClose} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save Component</button>
                </div>
            </div>
        </div>
    );
}