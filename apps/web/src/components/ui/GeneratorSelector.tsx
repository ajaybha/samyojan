'use client'
import { Wand2, Scan, GitBranch, RefreshCw } from 'lucide-react'

interface GeneratorSelectorProps {
  selected: string
  onSelect: (generator: string) => void
}

export default function GeneratorSelector({ selected, onSelect }: GeneratorSelectorProps) {
  
    const generators = [
        { id: 'Reinvent', icon: Wand2, label: 'De Novo Design', desc: 'Builds molecules from scratch.' },
        { id: 'LibInvent', icon: Scan, label: 'Scaffold Decoration', desc: 'Decorates a given scaffold.' },
        { id: 'LinkInvent', icon: GitBranch, label: 'Linker Design', desc: 'Links two fragments.' },
        { id: 'Mol2Mol', icon: RefreshCw, label: 'Molecule Optimization', desc: 'Finds similar, improved molecules.' },
    ];

    return (
        <select value={selected} onChange={(e) => onSelect(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
            {generators.map(g => (
                <option key={g.id} value={g.id}>{g.label} ({g.id})</option>
            ))}
        </select>
    );
}