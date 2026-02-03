'use client';

import { useState, useEffect } from 'react';
import {
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  BeakerIcon,
} from '@heroicons/react/24/outline';

interface MetricCardProps {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  color: 'emerald' | 'amber' | 'rose' | 'blue';
}

function MetricCard({ title, value, change, changeLabel, icon: Icon, color }: MetricCardProps) {
  const colorClasses = {
    emerald: 'from-emerald-500 to-teal-600 shadow-emerald-500/20',
    amber: 'from-amber-500 to-orange-600 shadow-amber-500/20',
    rose: 'from-rose-500 to-pink-600 shadow-rose-500/20',
    blue: 'from-blue-500 to-indigo-600 shadow-blue-500/20',
  };

  const isPositive = change >= 0;

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 group">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-slate-400 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-white mt-2">{value}</p>
          <div className={`flex items-center gap-1 mt-2 ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
            {isPositive ? (
              <ArrowTrendingUpIcon className="w-4 h-4" />
            ) : (
              <ArrowTrendingDownIcon className="w-4 h-4" />
            )}
            <span className="text-sm font-medium">{Math.abs(change)}%</span>
            <span className="text-slate-500 text-sm">{changeLabel}</span>
          </div>
        </div>
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
}

interface DefectItem {
  id: string;
  type: string;
  severity: 'critical' | 'major' | 'minor';
  line: string;
  time: string;
  status: 'open' | 'investigating' | 'resolved';
}

const mockDefects: DefectItem[] = [
  { id: 'DEF-001', type: 'Surface Contamination', severity: 'critical', line: 'Line A', time: '2 min ago', status: 'investigating' },
  { id: 'DEF-002', type: 'Label Misalignment', severity: 'minor', line: 'Line B', time: '15 min ago', status: 'open' },
  { id: 'DEF-003', type: 'Fill Level Variance', severity: 'major', line: 'Line A', time: '32 min ago', status: 'resolved' },
  { id: 'DEF-004', type: 'Seal Integrity', severity: 'critical', line: 'Line C', time: '45 min ago', status: 'investigating' },
  { id: 'DEF-005', type: 'Color Deviation', severity: 'minor', line: 'Line B', time: '1 hr ago', status: 'resolved' },
];

const severityColors = {
  critical: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
  major: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  minor: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
};

const statusColors = {
  open: 'bg-rose-500/20 text-rose-400',
  investigating: 'bg-amber-500/20 text-amber-400',
  resolved: 'bg-emerald-500/20 text-emerald-400',
};

export default function Dashboard() {
  const [aiInsight, setAiInsight] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const insight = "Based on current trends, Line A is showing a 23% increase in surface contamination defects over the past 4 hours. This correlates with the temperature variance detected in the coating chamber. Recommend immediate calibration check and filter inspection. Similar patterns preceded the Q3 recall in 2024.";
    let index = 0;
    
    const timer = setInterval(() => {
      if (index < insight.length) {
        setAiInsight(insight.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, 20);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Quality Dashboard</h2>
          <p className="text-slate-400 mt-1">Real-time manufacturing quality metrics</p>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <ClockIcon className="w-5 h-5" />
          <span className="text-sm">Last updated: Just now</span>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="First Pass Yield"
          value="98.7%"
          change={1.2}
          changeLabel="vs last week"
          icon={CheckCircleIcon}
          color="emerald"
        />
        <MetricCard
          title="Defect Rate"
          value="0.31%"
          change={-8.5}
          changeLabel="vs last week"
          icon={ExclamationTriangleIcon}
          color="amber"
        />
        <MetricCard
          title="Open CAPAs"
          value="12"
          change={-25}
          changeLabel="vs last month"
          icon={ClockIcon}
          color="rose"
        />
        <MetricCard
          title="Batch Release Rate"
          value="99.2%"
          change={0.8}
          changeLabel="vs target"
          icon={BeakerIcon}
          color="blue"
        />
      </div>

      {/* AI Insight Panel */}
      <div className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-2xl p-6 border border-emerald-500/20">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 flex-shrink-0">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-emerald-400 mb-2">AI Insight</h3>
            <p className="text-slate-300 leading-relaxed">
              {aiInsight}
              {isTyping && <span className="inline-block w-2 h-5 bg-emerald-400 ml-1 animate-pulse"></span>}
            </p>
          </div>
        </div>
      </div>

      {/* Recent Defects Table */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
        <div className="p-6 border-b border-slate-700/50">
          <h3 className="text-lg font-semibold text-white">Recent Defects</h3>
          <p className="text-slate-400 text-sm mt-1">AI-classified quality events from the past 2 hours</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-900/50">
                <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-3">ID</th>
                <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-3">Type</th>
                <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-3">Severity</th>
                <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-3">Line</th>
                <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-3">Time</th>
                <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {mockDefects.map((defect) => (
                <tr key={defect.id} className="hover:bg-slate-700/20 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono text-emerald-400">{defect.id}</td>
                  <td className="px-6 py-4 text-sm text-white">{defect.type}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${severityColors[defect.severity]}`}>
                      {defect.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-300">{defect.line}</td>
                  <td className="px-6 py-4 text-sm text-slate-400">{defect.time}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[defect.status]}`}>
                      {defect.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Production Lines Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {['Line A', 'Line B', 'Line C'].map((line, idx) => (
          <div key={line} className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-white font-semibold">{line}</h4>
              <span className={`w-3 h-3 rounded-full ${idx === 0 ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`}></span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">OEE</span>
                <span className="text-white font-medium">{[87.3, 92.1, 89.7][idx]}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${idx === 0 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                  style={{ width: `${[87.3, 92.1, 89.7][idx]}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Units/hr</span>
                <span className="text-white font-medium">{[1247, 1389, 1302][idx]}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Defects (24h)</span>
                <span className={`font-medium ${idx === 0 ? 'text-amber-400' : 'text-emerald-400'}`}>{[23, 8, 12][idx]}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
