import { mockExperiments } from '@/src/lib/mockData'

export default function RunningExperiments() {
  
    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Experiment Runs</h1>
            
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-8">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Recent Run Metrics</h2>
                    <div>
                        <label className="text-sm font-medium text-gray-700 mr-2">Modality:</label>
                        <select className="p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
                            <option>PROTAC (Linker Design)</option>
                            <option>Small Molecule (De Novo)</option>
                        </select>
                    </div>
                </div>
                <div className="h-64 bg-gray-50 rounded-md p-4 flex items-end gap-4">
                    {/* Mock Chart */}
                    <div className="flex-1 h-full flex flex-col justify-end items-center"><div className="w-1/2 bg-blue-300 rounded-t-md" style={{height: '80%'}}></div><span className="text-xs mt-1">Run 1</span></div>
                    <div className="flex-1 h-full flex flex-col justify-end items-center"><div className="w-1/2 bg-green-300 rounded-t-md" style={{height: '85%'}}></div><span className="text-xs mt-1">Run 2</span></div>
                    <div className="flex-1 h-full flex flex-col justify-end items-center"><div className="w-1/2 bg-blue-300 rounded-t-md" style={{height: '70%'}}></div><span className="text-xs mt-1">Run 3</span></div>
                    <div className="flex-1 h-full flex flex-col justify-end items-center"><div className="w-1/2 bg-green-300 rounded-t-md" style={{height: '90%'}}></div><span className="text-xs mt-1">Run 4</span></div>
                    <div className="flex-1 h-full flex flex-col justify-end items-center"><div className="w-1/2 bg-blue-300 rounded-t-md" style={{height: '95%'}}></div><span className="text-xs mt-1">Run 5</span></div>
                </div>
                 <div className="flex justify-center gap-6 mt-4 text-sm">
                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-blue-300 rounded-sm"></div><span>Binding Affinity</span></div>
                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-green-300 rounded-sm"></div><span>Uniqueness</span></div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <h2 className="text-xl font-semibold mb-4">All Runs</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b border-gray-200">
                            <tr className="text-sm text-gray-600">
                                <th className="p-4">Experiment Name</th>
                                <th className="p-4">Status</th>
                                <th className="p-4 w-1/4">Progress</th>
                                <th className="p-4">Start Time</th>
                                <th className="p-4">End Time</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockExperiments.map(exp => (
                                <tr key={exp.id} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="p-4 font-semibold">{exp.name}</td>
                                    <td className="p-4"><span className={`px-2 py-1 text-xs font-semibold rounded-full ${ exp.status === 'Completed' ? 'bg-green-100 text-green-800' : exp.status === 'In Progress' ? 'bg-blue-100 text-blue-800' : exp.status === 'Queued' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800' }`}>{exp.status}</span></td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-full bg-gray-200 rounded-full h-2.5"><div className={`h-2.5 rounded-full ${ exp.status === 'Failed' ? 'bg-red-500' : 'bg-blue-600' }`} style={{ width: `${exp.progress}%` }}></div></div>
                                            <span className="text-sm text-gray-600">{exp.progress}%</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-gray-600">{exp.startTime}</td>
                                    <td className="p-4 text-gray-600">{exp.status === 'Completed' || exp.status === 'Failed' ? exp.endTime : exp.eta}</td>
                                    <td className="p-4"><button className="text-blue-600 hover:underline">View Details</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}