import { Experiment } from '@/src/lib/types'

interface SelectExperimentProps {
  experiments: Experiment[]
  defaultId?: number
}

export default function SelectExperiment({ experiments, defaultId }: SelectExperimentProps) {
    return (
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Experiment</label>
            <select defaultValue={defaultId} className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
                <option value="">Choose an experiment</option>
                {experiments.map(exp => ( <option key={exp.id} value={exp.id}>{exp.name}</option> ))}
            </select>
        </div>
    );
}