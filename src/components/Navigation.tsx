'use client';

import { 
  ChartBarIcon, 
  ExclamationTriangleIcon, 
  ShieldCheckIcon, 
  ClipboardDocumentListIcon 
} from '@heroicons/react/24/outline';

type Tab = 'dashboard' | 'defects' | 'compliance' | 'audits';

interface NavigationProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const tabs = [
  { id: 'dashboard' as Tab, name: 'Dashboard', icon: ChartBarIcon },
  { id: 'defects' as Tab, name: 'Defect Analysis', icon: ExclamationTriangleIcon },
  { id: 'compliance' as Tab, name: 'Compliance AI', icon: ShieldCheckIcon },
  { id: 'audits' as Tab, name: 'Audit Tracker', icon: ClipboardDocumentListIcon },
];

export default function Navigation({ activeTab, setActiveTab }: NavigationProps) {
  return (
    <nav className="bg-slate-900/80 backdrop-blur-xl border-b border-slate-700/50 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <ShieldCheckIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">QC Copilot</h1>
              <p className="text-xs text-slate-400">AI-Powered Quality Control</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-emerald-500/20 text-emerald-400 shadow-lg shadow-emerald-500/10'
                    : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-medium hidden md:inline">{tab.name}</span>
              </button>
            ))}
          </div>

          {/* Status */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-sm text-slate-400">System Active</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
