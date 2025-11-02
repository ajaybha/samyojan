import { Upload, Trash2 } from 'lucide-react'
import { mockDatasets } from '@/src/lib/mockData'

export default function DatasetManager() {
  
    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Manage Datasets</h1>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    <Upload size={18} />
                    Upload Dataset
                </button>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b border-gray-200">
                            <tr className="text-sm text-gray-600">
                                <th className="p-4">Dataset Name</th><th className="p-4">Type</th><th className="p-4">Records</th><th className="p-4">Date Added</th><th className="p-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockDatasets.map(d => (
                                <tr key={d.id} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="p-4 font-semibold">{d.name}</td>
                                    <td className="p-4 text-gray-600">{d.type}</td>
                                    <td className="p-4 text-gray-600">{d.records}</td>
                                    <td className="p-4 text-gray-600">{d.added}</td>
                                    <td className="p-4">
                                        <div className="flex gap-4 text-gray-500">
                                            <button className="hover:text-blue-600">View Details</button>
                                            <button className="hover:text-red-600"><Trash2 size={18} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );

}