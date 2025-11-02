'use client'

import { useState } from 'react'
import Sidebar from '@/components/layout/Sidebar'
import ExperimentDesigner from '@/components/pages/ExperimentDesigner'
import RunningExperiments from '@/components/pages/RunningExperiments'
import CompareResults from '@/components/pages/CompareResults'
import DatasetManager from '@/components/pages/DatasetManager'
import ScoringComponentCatalog from '@/components/pages/ScoringComponentCatalog'

export default function Home() {
  const [activeView, setActiveView] = useState('design')
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)

  const renderView = () => {
    switch (activeView) {
      case 'design':
        return <ExperimentDesigner />
      case 'experiments':
        return <RunningExperiments />
      case 'compare':
        return <CompareResults />
      case 'datasets':
        return <DatasetManager />
      case 'scoring':
        return <ScoringComponentCatalog />
      default:
        return <ExperimentDesigner />
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView} 
        isCollapsed={isSidebarCollapsed} 
        setIsCollapsed={setIsSidebarCollapsed} 
      />
      <main className={`flex-1 overflow-y-auto p-8 transition-all duration-300 ${isSidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
        {renderView()}
      </main>
    </div>
  )
}