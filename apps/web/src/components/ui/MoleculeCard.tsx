import { View } from 'lucide-react'
import Image from 'next/image'

interface MoleculeCardProps {
  affinity: string
  saScore?: string
  isNative?: boolean
  imgUrl: string
}

export default function MoleculeCard({ affinity, saScore, isNative = false, imgUrl }: MoleculeCardProps) {
  
    return (
        <div className="border rounded-lg p-3 bg-white shadow-sm">
            <img src={imgUrl} alt="Molecule Structure" className="w-full rounded-md mb-3 aspect-video object-cover"/>
            <p className="text-sm font-semibold"><strong>Binding Affinity:</strong> {affinity} kcal/mol</p>
            {!isNative && <p className="text-sm"><strong>SA Score:</strong> {saScore}</p>}
            <button className="w-full mt-3 px-3 py-2 bg-gray-100 text-gray-700 text-sm rounded-md hover:bg-gray-200 flex items-center justify-center gap-2">
                <View size={16} />
                View 3D Pose
            </button>
        </div>
    );
}