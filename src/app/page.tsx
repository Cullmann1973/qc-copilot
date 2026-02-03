'use client';

import { useState } from 'react';
import Dashboard from '@/components/Dashboard';
import DefectClassifier from '@/components/DefectClassifier';
import ComplianceChat from '@/components/ComplianceChat';
import AuditTracker from '@/components/AuditTracker';
import Navigation from '@/components/Navigation';

type Tab = 'dashboard' | 'defects' | 'compliance' | 'audits';

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="container mx-auto px-4 py-8">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'defects' && <DefectClassifier />}
        {activeTab === 'compliance' && <ComplianceChat />}
        {activeTab === 'audits' && <AuditTracker />}
      </div>
    </main>
  );
}
