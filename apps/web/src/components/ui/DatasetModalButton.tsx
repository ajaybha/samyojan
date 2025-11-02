'use client'
import { useState } from 'react'
import { PlusCircle } from 'lucide-react'
import { Dataset } from '@/src/lib/types'
import DatasetModal from '../modals/DatasetModal'

interface DatasetModalButtonProps {
  onSelect: (dataset: Dataset) => void
  selectedDataset: Dataset | null
}

export default function DatasetModalButton({ onSelect, selectedDataset }: DatasetModalButtonProps) {

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSelect = (dataset) => {
        onSelect(dataset);
        setIsModalOpen(false);
    };

    return (
        <>
            <button onClick={() => setIsModalOpen(true)} className="w-full p-2 border border-gray-300 rounded-md text-left flex items-center justify-between hover:bg-gray-50">
                <span>{selectedDataset ? selectedDataset.name : 'Select Actives SMILES'}</span>
                <PlusCircle size={18} className="text-gray-500"/>
            </button>
            {isModalOpen && <DatasetModal onClose={() => setIsModalOpen(false)} onSelect={handleSelect} selectionMode="single" />}
        </>
    );
}