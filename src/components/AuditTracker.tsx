'use client';

import { useState } from 'react';
import {
  ClipboardDocumentListIcon,
  CheckCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  CalendarIcon,
  UserIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  SparklesIcon,
  PlusIcon,
} from '@heroicons/react/24/outline';

interface Finding {
  id: string;
  title: string;
  description: string;
  severity: 'critical' | 'major' | 'minor' | 'observation';
  source: string;
  dateIdentified: string;
  dueDate: string;
  owner: string;
  status: 'open' | 'in-progress' | 'pending-verification' | 'closed';
  capa?: string;
  rootCause?: string;
  actions?: string[];
  aiSuggestion?: string;
}

const mockFindings: Finding[] = [
  {
    id: 'AUD-2024-001',
    title: 'Temperature Monitoring Gap in Cold Storage',
    description: 'Temperature records missing for 4-hour period on 12/15. Backup monitoring system not activated during primary sensor maintenance.',
    severity: 'major',
    source: 'FDA Inspection - Nov 2024',
    dateIdentified: '2024-11-28',
    dueDate: '2025-01-28',
    owner: 'John Martinez',
    status: 'in-progress',
    capa: 'CAPA-2024-089',
    rootCause: 'No formal procedure for backup system activation during maintenance',
    actions: [
      'Develop SOP for backup monitoring activation',
      'Install redundant temperature sensors',
      'Train personnel on new procedures',
    ],
    aiSuggestion: 'Consider implementing IoT-based continuous monitoring with automatic failover. Similar finding closed in 23 days at peer facilities using this approach.',
  },
  {
    id: 'AUD-2024-002',
    title: 'Training Records Incomplete for New Equipment',
    description: 'Three operators using new filling line without documented completion of qualification requirements.',
    severity: 'major',
    source: 'Internal Audit - Q4 2024',
    dateIdentified: '2024-12-05',
    dueDate: '2025-02-05',
    owner: 'Sarah Chen',
    status: 'open',
    aiSuggestion: 'Training gap identified across 3 operators. AI recommends prioritized training schedule based on shift coverage needs. Estimated completion: 12 business days.',
  },
  {
    id: 'AUD-2024-003',
    title: 'Deviation Investigation Timeline Exceeded',
    description: 'DEV-2024-156 investigation exceeded 30-day target. Final report submitted at Day 47.',
    severity: 'minor',
    source: 'Quality Metrics Review',
    dateIdentified: '2024-12-10',
    dueDate: '2025-01-10',
    owner: 'Michael Kim',
    status: 'pending-verification',
    capa: 'CAPA-2024-092',
    rootCause: 'Insufficient investigation resources during peak production period',
    actions: [
      'Implement deviation aging dashboard',
      'Add investigation backlog to daily tier meetings',
      'Cross-train two additional investigators',
    ],
  },
  {
    id: 'AUD-2024-004',
    title: 'Cleaning Validation Protocol Update Needed',
    description: 'Current cleaning validation does not address new product introduction with different API characteristics.',
    severity: 'observation',
    source: 'Internal Audit - Q4 2024',
    dateIdentified: '2024-12-12',
    dueDate: '2025-03-12',
    owner: 'Lisa Wong',
    status: 'open',
    aiSuggestion: 'Based on API solubility profile, recommend adding rinse sampling points at positions 3 and 7. Similar cleaning validation completed in 45 days for comparable product.',
  },
  {
    id: 'AUD-2024-005',
    title: 'Batch Record Review Signature Missing',
    description: 'Lot 2024-1189 released without QA final review signature on page 23.',
    severity: 'critical',
    source: 'Customer Complaint Investigation',
    dateIdentified: '2024-12-18',
    dueDate: '2025-01-03',
    owner: 'David Park',
    status: 'in-progress',
    capa: 'CAPA-2024-095',
    rootCause: 'Electronic batch record system allowed progression without mandatory signature capture',
    actions: [
      'Immediate software patch to enforce signature requirements',
      'Review all batches released in past 30 days',
      'System validation of signature enforcement',
    ],
    aiSuggestion: 'URGENT: Batch review indicates 2 additional lots may be affected. Recommend immediate hold pending verification. Auto-generated affected lot list available.',
  },
];

const severityConfig = {
  critical: { color: 'rose', label: 'Critical', bg: 'bg-rose-500/20', text: 'text-rose-400', border: 'border-rose-500/30' },
  major: { color: 'amber', label: 'Major', bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/30' },
  minor: { color: 'blue', label: 'Minor', bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30' },
  observation: { color: 'slate', label: 'Observation', bg: 'bg-slate-500/20', text: 'text-slate-400', border: 'border-slate-500/30' },
};

const statusConfig = {
  'open': { label: 'Open', bg: 'bg-rose-500/20', text: 'text-rose-400' },
  'in-progress': { label: 'In Progress', bg: 'bg-amber-500/20', text: 'text-amber-400' },
  'pending-verification': { label: 'Pending Verification', bg: 'bg-blue-500/20', text: 'text-blue-400' },
  'closed': { label: 'Closed', bg: 'bg-emerald-500/20', text: 'text-emerald-400' },
};

export default function AuditTracker() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'open' | 'in-progress' | 'closed'>('all');

  const filteredFindings = mockFindings.filter((f) => {
    if (filter === 'all') return true;
    if (filter === 'open') return f.status === 'open';
    if (filter === 'in-progress') return f.status === 'in-progress' || f.status === 'pending-verification';
    if (filter === 'closed') return f.status === 'closed';
    return true;
  });

  const stats = {
    total: mockFindings.length,
    open: mockFindings.filter((f) => f.status === 'open').length,
    inProgress: mockFindings.filter((f) => f.status === 'in-progress' || f.status === 'pending-verification').length,
    closed: mockFindings.filter((f) => f.status === 'closed').length,
    overdue: mockFindings.filter((f) => new Date(f.dueDate) < new Date() && f.status !== 'closed').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Audit Finding Tracker</h2>
          <p className="text-slate-400 mt-1">Monitor and manage audit findings and CAPAs</p>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold py-2.5 px-5 rounded-xl hover:shadow-lg hover:shadow-emerald-500/25 transition-all">
          <PlusIcon className="w-5 h-5" />
          New Finding
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'Total Findings', value: stats.total, icon: ClipboardDocumentListIcon, color: 'slate' },
          { label: 'Open', value: stats.open, icon: ExclamationTriangleIcon, color: 'rose' },
          { label: 'In Progress', value: stats.inProgress, icon: ClockIcon, color: 'amber' },
          { label: 'Closed', value: stats.closed, icon: CheckCircleIcon, color: 'emerald' },
          { label: 'Overdue', value: stats.overdue, icon: CalendarIcon, color: 'rose' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-xs font-medium">{stat.label}</p>
                <p className={`text-2xl font-bold mt-1 ${stat.color === 'rose' && stat.value > 0 ? 'text-rose-400' : stat.color === 'emerald' ? 'text-emerald-400' : 'text-white'}`}>
                  {stat.value}
                </p>
              </div>
              <stat.icon className={`w-8 h-8 ${stat.color === 'rose' ? 'text-rose-400/50' : stat.color === 'emerald' ? 'text-emerald-400/50' : stat.color === 'amber' ? 'text-amber-400/50' : 'text-slate-500'}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {(['all', 'open', 'in-progress', 'closed'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filter === f
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-700/50 border border-transparent'
            }`}
          >
            {f === 'all' ? 'All' : f === 'in-progress' ? 'In Progress' : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Findings List */}
      <div className="space-y-4">
        {filteredFindings.map((finding) => {
          const isExpanded = expandedId === finding.id;
          const severity = severityConfig[finding.severity];
          const status = statusConfig[finding.status];
          const isOverdue = new Date(finding.dueDate) < new Date() && finding.status !== 'closed';

          return (
            <div
              key={finding.id}
              className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden"
            >
              {/* Header Row */}
              <button
                onClick={() => setExpandedId(isExpanded ? null : finding.id)}
                className="w-full p-4 flex items-center gap-4 hover:bg-slate-700/20 transition-colors text-left"
              >
                {isExpanded ? (
                  <ChevronDownIcon className="w-5 h-5 text-slate-400" />
                ) : (
                  <ChevronRightIcon className="w-5 h-5 text-slate-400" />
                )}
                
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${severity.bg} ${severity.text} ${severity.border} border`}>
                  {severity.label}
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400 font-mono text-sm">{finding.id}</span>
                    <span className="text-white font-medium truncate">{finding.title}</span>
                  </div>
                  <p className="text-slate-400 text-sm truncate mt-0.5">{finding.source}</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right hidden md:block">
                    <p className={`text-sm font-medium ${isOverdue ? 'text-rose-400' : 'text-slate-300'}`}>
                      Due: {new Date(finding.dueDate).toLocaleDateString()}
                    </p>
                    <div className="flex items-center gap-1 text-slate-400 text-xs mt-0.5">
                      <UserIcon className="w-3 h-3" />
                      {finding.owner}
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.text}`}>
                    {status.label}
                  </span>
                </div>
              </button>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="px-4 pb-4 border-t border-slate-700/50 pt-4 space-y-4">
                  {/* Description */}
                  <div>
                    <h4 className="text-sm font-medium text-slate-400 mb-2">Description</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">{finding.description}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Root Cause */}
                    {finding.rootCause && (
                      <div className="bg-slate-900/50 rounded-xl p-4">
                        <h4 className="text-sm font-medium text-slate-400 mb-2">Root Cause</h4>
                        <p className="text-slate-300 text-sm">{finding.rootCause}</p>
                      </div>
                    )}

                    {/* Actions */}
                    {finding.actions && (
                      <div className="bg-slate-900/50 rounded-xl p-4">
                        <h4 className="text-sm font-medium text-slate-400 mb-2">Corrective Actions</h4>
                        <ul className="space-y-1">
                          {finding.actions.map((action, idx) => (
                            <li key={idx} className="text-slate-300 text-sm flex items-start gap-2">
                              <CheckCircleIcon className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                              {action}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* AI Suggestion */}
                  {finding.aiSuggestion && (
                    <div className={`rounded-xl p-4 ${finding.severity === 'critical' ? 'bg-rose-500/10 border border-rose-500/20' : 'bg-emerald-500/10 border border-emerald-500/20'}`}>
                      <div className="flex items-start gap-3">
                        <SparklesIcon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${finding.severity === 'critical' ? 'text-rose-400' : 'text-emerald-400'}`} />
                        <div>
                          <h4 className={`text-sm font-medium mb-1 ${finding.severity === 'critical' ? 'text-rose-400' : 'text-emerald-400'}`}>AI Recommendation</h4>
                          <p className="text-slate-300 text-sm leading-relaxed">{finding.aiSuggestion}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-4 text-sm text-slate-400">
                      {finding.capa && (
                        <span className="flex items-center gap-1">
                          <ClipboardDocumentListIcon className="w-4 h-4" />
                          {finding.capa}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <CalendarIcon className="w-4 h-4" />
                        Identified: {new Date(finding.dateIdentified).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white bg-slate-700/50 hover:bg-slate-700 rounded-lg transition-colors">
                        View Details
                      </button>
                      <button className="px-4 py-2 text-sm font-medium text-white bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 rounded-lg transition-colors">
                        Update Status
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
