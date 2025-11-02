import { LineChart } from 'lucide-react'
import { mockExperiments } from '@/src/lib/mockData'
import SelectExperiment from '../ui/SelectExperiment'
import MoleculeCard from '../ui/MoleculeCard'

export default function CompareResults() {
  
    const completedExperiments = mockExperiments.filter(e => e.status === 'Completed');
    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Compare Experiment Results</h1>
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-8">
                <h2 className="text-xl font-semibold mb-4">Select Experiments to Compare</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <SelectExperiment experiments={completedExperiments} defaultId={1} />
                    <SelectExperiment experiments={completedExperiments} defaultId={6} />
                </div>
            </div>
            
            {/* Charts inspired by REINVENT Paper Fig 5 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <h3 className="text-lg font-semibold mb-4">Cumulative Hits Over Epoch (Fig 5a)</h3>
                    <div className="h-64 bg-gray-50 rounded-md flex items-center justify-center p-4 relative">
                        {/* Mock Line Chart */}
                        <LineChart className="text-gray-300" size={64} />
                        <p className="text-gray-500 ml-4">Mock Line Chart Placeholder</p>
                        <div className="absolute top-4 right-4 text-sm space-y-1">
                            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-blue-500 rounded-sm"></div><span>Run v1</span></div>
                            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-green-500 rounded-sm"></div><span>Run v2-TL</span></div>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <h3 className="text-lg font-semibold mb-4">Diversity Plot - PCA (Fig 5b)</h3>
                    <div className="h-64 bg-gray-50 rounded-md flex items-center justify-center p-4 relative">
                        {/* Mock Scatter Plot */}
                        <div className="absolute w-3 h-3 bg-blue-500 rounded-full opacity-70" style={{bottom: '80%', left: '30%'}}></div>
                        <div className="absolute w-3 h-3 bg-blue-500 rounded-full opacity-70" style={{bottom: '75%', left: '40%'}}></div>
                        <div className="absolute w-3 h-3 bg-blue-500 rounded-full opacity-70" style={{bottom: '60%', left: '35%'}}></div>
                        <div className="absolute w-3 h-3 bg-green-500 rounded-full opacity-70" style={{bottom: '60%', left: '70%'}}></div>
                        <div className="absolute w-3 h-3 bg-green-500 rounded-full opacity-70" style={{bottom: '55%', left: '80%'}}></div>
                        <div className="absolute w-3 h-3 bg-green-500 rounded-full opacity-70" style={{bottom: '45%', left: '75%'}}></div>
                        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-gray-500 text-sm">PCA 1</span>
                        <span className="absolute top-1/2 -left-2 -translate-y-1/2 text-gray-500 text-sm -rotate-90">PCA 2</span>
                    </div>
                </div>
            </div>
            
            {/* Top Molecules (Fig 5d) */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <h3 className="text-lg font-semibold mb-4">Top Hits & Docking Poses (Fig 5d)</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h4 className="font-semibold mb-2">Native Ligand (PDB 2XCH)</h4>
                        <MoleculeCard 
                            affinity="-10.1" 
                            saScore="N/A" 
                            isNative={true}
                            imgUrl="https://placehold.co/200x150/e0e7ff/4338ca?text=Native+Ligand"
                        />
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2">PROTAC-linker-optimization-v1</h4>
                        <MoleculeCard 
                            affinity="-9.8" 
                            saScore="2.1" 
                            imgUrl="https://placehold.co/200x150/dbeafe/1d4ed8?text=Molecule+A"
                        />
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2">PROTAC-run-v2-TL</h4>
                         <MoleculeCard 
                            affinity="-10.5" 
                            saScore="2.5" 
                            imgUrl="https://placehold.co/200x150/d1fae5/047857?text=Molecule+B"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}