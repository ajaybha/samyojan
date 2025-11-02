import { 
  Workflow, Play, BarChart2, Database, Library, 
  Settings, ChevronLeft, ChevronRight 
} from 'lucide-react'

interface SidebarProps {
  activeView: string
  setActiveView: (view: string) => void
  isCollapsed: boolean
  setIsCollapsed: (collapsed: boolean) => void
}

export default function Sidebar({ activeView, setActiveView, isCollapsed, setIsCollapsed }: SidebarProps) {
  const navItems = [
    { id: 'design', icon: Workflow, label: 'Design Experiment' },
    { id: 'experiments', icon: Play, label: 'Experiments' },
    { id: 'compare', icon: BarChart2, label: 'Compare Results' },
    { id: 'datasets', icon: Database, label: 'Datasets' },
    { id: 'scoring', icon: Library, label: 'Scoring Components' },
  ]

  return (
    <div className={`fixed top-0 left-0 h-full bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'}`}>
      <div className={`flex items-center p-4 border-b border-gray-200 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
        {!isCollapsed && <span className="font-bold text-xl text-blue-600">BioForge</span>}
        <button onClick={() => setIsCollapsed(!isCollapsed)} className="p-2 rounded-md hover:bg-gray-100">
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>
      <nav className="flex-1 mt-6">
        <ul>
          {navItems.map(item => (
            <li key={item.id} className="px-4 mb-2">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  setActiveView(item.id)
                }}
                className={`flex items-center p-3 rounded-lg transition-colors ${activeView === item.id ? 'bg-blue-50 text-blue-600 font-semibold' : 'hover:bg-gray-100'}`}
              >
                <item.icon size={20} className="flex-shrink-0" />
                {!isCollapsed && <span className="ml-4">{item.label}</span>}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t border-gray-200">
        <a href="#" onClick={(e) => e.preventDefault()} className={`flex items-center p-3 rounded-lg transition-colors hover:bg-gray-100`}>
          <Settings size={20} className="flex-shrink-0" />
          {!isCollapsed && <span className="ml-4">Settings</span>}
        </a>
      </div>
    </div>
  )
}