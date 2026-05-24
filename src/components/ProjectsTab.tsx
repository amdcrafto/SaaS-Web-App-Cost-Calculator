/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  FolderGit2, 
  Trash2, 
  RefreshCcw, 
  Mail, 
  Calendar, 
  CheckCircle, 
  Clock, 
  Search, 
  SlidersHorizontal,
  ChevronDown,
  Info
} from 'lucide-react';
import { ProjectEstimate, BaseRates } from '../types';
import { formatMoney, getServiceLabel, getTimelineLabel } from '../utils/pricing';

interface ProjectsTabProps {
  savedEstimates: ProjectEstimate[];
  onDeleteEstimate: (id: string) => void;
  onLoadEstimate: (id: string) => void;
  onUpdateStatus: (id: string, status: ProjectEstimate['status']) => void;
  onInquireProject: (est: ProjectEstimate) => void;
  baseRates: BaseRates;
}

export default function ProjectsTab({
  savedEstimates,
  onDeleteEstimate,
  onLoadEstimate,
  onUpdateStatus,
  onInquireProject,
  baseRates
}: ProjectsTabProps) {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<string>('all');
  const [activeInfoId, setActiveInfoId] = React.useState<string | null>(null);

  // Filter list
  const filteredEstimates = savedEstimates.filter((est) => {
    const matchesSearch = est.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      (est.clientName && est.clientName.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || est.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Calculate high level overview metrics
  const draftsCount = savedEstimates.filter(e => e.status === 'Draft').length;
  const inqSentCount = savedEstimates.filter(e => e.status === 'Inquiry Sent').length;
  const bookedCount = savedEstimates.filter(e => e.status === 'Booked').length;

  const getStatusBadgeClass = (status: ProjectEstimate['status']) => {
    switch (status) {
      case 'Draft': return 'bg-gray-800 text-gray-300';
      case 'Inquiry Sent': return 'bg-yellow-950/40 text-yellow-500 border border-yellow-500/10';
      case 'In Review': return 'bg-blue-950/40 text-blue-400 border border-blue-400/10';
      case 'Booked': return 'bg-emerald-950/40 text-[#22c55e] border border-emerald-500/10';
      case 'Completed': return 'bg-indigo-950/40 text-indigo-400 border border-indigo-500/10';
      default: return 'bg-gray-800 text-gray-300';
    }
  };

  return (
    <div className="w-full space-y-8" id="projects-tab-view">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/5 pb-5">
        <div>
          <span className="font-mono text-xs tracking-widest text-[#ff5656] uppercase">ESTIMATION BLUEPRINTS</span>
          <h2 className="font-sans text-3xl font-extrabold text-white mt-1">Saved Proposals Workspace</h2>
          <p className="text-xs text-gray-400 mt-1">Workspace to monitor configured bids, edit project lines, and manage client inquiries.</p>
        </div>
        
        {/* Simple count indicators */}
        <div className="flex items-center space-x-3 text-xs">
          <span className="px-3 py-1 rounded bg-white/5 border border-white/5 text-gray-400">
            Drafts: <strong className="text-white font-mono">{draftsCount}</strong>
          </span>
          <span className="px-3 py-1 rounded bg-[#ff5656]/5 border border-[#ff5656]/10 text-[#ffb4a3]">
            Inquiries: <strong className="text-[#ff5656] font-mono">{inqSentCount}</strong>
          </span>
          <span className="px-3 py-1 rounded bg-emerald-950/30 border border-emerald-500/10 text-[#22c55e]">
            Booked: <strong className="text-[#22c55e] font-mono">{bookedCount}</strong>
          </span>
        </div>
      </div>

      {/* FILTER CONTROLS BAR */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 bg-[#1c1b1b] p-4 rounded-xl border border-white/5">
        
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search proposals by headline or client..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm text-white rounded-lg bg-[#0d0d0d] border border-white/10 focus:outline-none focus:border-[#ff5656]"
            id="proj-search-input"
          />
        </div>

        {/* Status Dropdown Filter */}
        <div className="flex items-center space-x-2">
          <SlidersHorizontal className="h-4 w-4 text-gray-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-sm bg-[#0d0d0d] text-white px-3 py-2 rounded-lg border border-white/10 focus:outline-none pr-8 cursor-pointer appearance-none relative"
            id="proj-status-filter"
          >
            <option value="all">All Project Statuses</option>
            <option value="Draft">Draft</option>
            <option value="Inquiry Sent">Inquiry Sent</option>
            <option value="In Review">In Review</option>
            <option value="Booked">Booked</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

      </div>

      {/* ESTIMATE MATRIX GRID */}
      {filteredEstimates.length === 0 ? (
        <div className="bg-[#1c1b1b] border border-white/5 rounded-2xl p-12 text-center max-w-xl mx-auto space-y-4">
          <FolderGit2 className="h-12 w-12 text-gray-600 mx-auto" />
          <h4 className="text-lg font-semibold text-white">No Configurations Found</h4>
          <p className="text-gray-400 text-xs leading-relaxed">
            There are no saved proposals matching {searchTerm ? `"${searchTerm}"` : 'your filters'}. Launch the Cost Calculator to configure a custom system architecture.
          </p>
          <button
            onClick={() => {
              // Resetting happens at app-level
              document.getElementById('nav-link-calculator')?.click();
            }}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#ff5656] to-[#ffb780] text-black text-xs font-semibold cursor-pointer"
          >
            Configure New Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="projects-grid-list">
          {filteredEstimates.map((est) => (
            <div 
              key={est.id} 
              className="bg-[#1c1b1b] border border-white/5 hover:border-white/10 rounded-xl p-5 flex flex-col justify-between space-y-4 transition-all relative overflow-hidden group"
              id={`project-card-${est.id}`}
            >
              {/* TOP STRIP */}
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-sans text-sm font-semibold text-white truncate max-w-[170px]" title={est.name}>
                    {est.name}
                  </h3>
                  
                  {/* Status pills selector drops */}
                  <div className="relative">
                    <select
                      value={est.status}
                      onChange={(e) => onUpdateStatus(est.id, e.target.value as ProjectEstimate['status'])}
                      className={`text-[10px] font-mono rounded px-2 py-0.5 font-semibold cursor-pointer focus:outline-none appearance-none pr-5 ${getStatusBadgeClass(est.status)}`}
                      title="Update Pipeline Phase"
                    >
                      <option value="Draft">Draft</option>
                      <option value="Inquiry Sent">Inquiry Sent</option>
                      <option value="In Review">In Review</option>
                      <option value="Booked">Booked</option>
                      <option value="Completed">Completed</option>
                    </select>
                    <ChevronDown className="absolute right-1 top-2 h-2.5 w-2.5 pointer-events-none opacity-50" />
                  </div>
                </div>

                <div className="flex items-center space-x-1 text-[10px] text-gray-500 font-mono">
                  <Clock className="h-3 w-3" />
                  <span>{new Date(est.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              {/* SERVICE SCOPE SUMMARY ACCORDION */}
              <div className="bg-[#0d0d0d] rounded-lg p-3.5 space-y-2 text-xs">
                
                <div className="flex justify-between items-center text-gray-400">
                  <span>Scope Type:</span>
                  <span className="text-white font-semibold">{getServiceLabel(est.service)}</span>
                </div>

                <div className="flex justify-between items-center text-gray-400">
                  <span>Scale Metric:</span>
                  <span className="text-white font-semibold font-mono">{est.pages} Pages</span>
                </div>

                <div className="flex justify-between items-center text-gray-400">
                  <span>Timeline Limit:</span>
                  <span className="text-white font-mono">{getTimelineLabel(est.timeline)}</span>
                </div>

                {/* Additional metrics info drawer tooltip toggle */}
                <div className="flex justify-between items-center text-gray-400 pt-1.5 border-t border-white/5">
                  <button 
                    onClick={() => setActiveInfoId(activeInfoId === est.id ? null : est.id)}
                    className="flex items-center space-x-1 text-[10px] text-gray-500 hover:text-white cursor-pointer"
                  >
                    <Info className="h-3 w-3" />
                    <span>Cost Specs</span>
                  </button>
                  <span className="font-semibold text-[#ffb780] font-mono">
                    {formatMoney(est.webfluinCost, baseRates.currencySymbol)}
                  </span>
                </div>

                {/* Expanded Specifications drawer */}
                {activeInfoId === est.id && (
                  <div className="bg-white/5 p-2 rounded-lg text-[10px] text-gray-300 mt-2 space-y-1 block leading-relaxed">
                    <span className="text-white font-semibold block uppercase tracking-wide">Configuration Add-ons:</span>
                    <div>• Content creation: <strong className="text-white">{est.helpWithContent ? 'Yes' : 'No'}</strong></div>
                    <div>• Performance SEO: <strong className="text-white">{est.seoOptimization ? 'Yes' : 'No'}</strong></div>
                    <div className="border-t border-white/5 pt-1 mt-1 text-[9px] text-gray-500">
                      Savings generated vs typical agency margins and resource costs is <strong className="text-[#22c55e]">{formatMoney(est.agencyCost - est.webfluinCost, baseRates.currencySymbol)}</strong> (approx. {Math.round(((est.agencyCost - est.webfluinCost)/est.agencyCost)*100)}% preserved budget).
                    </div>
                  </div>
                )}

              </div>

              {/* ACTION TOOLBAR STRIP */}
              <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                
                {/* Reload to calculator */}
                <button
                  onClick={() => onLoadEstimate(est.id)}
                  className="flex-1 flex items-center justify-center space-x-1 py-1.5 rounded bg-white/5 hover:bg-white/10 text-white font-sans font-semibold text-xs transition-colors cursor-pointer"
                  id={`btn-load-proj-${est.id}`}
                  title="Reload this config into the live calculator parameters"
                >
                  <RefreshCcw className="h-3.5 w-3.5 text-gray-400" />
                  <span>Edit in Calc</span>
                </button>

                {/* Contact Inquiry Shortcut */}
                <button
                  onClick={() => onInquireProject(est)}
                  className="flex-1 flex items-center justify-center space-x-1 py-1.5 rounded bg-[#ff5656]/15 hover:bg-[#ff5656]/35 text-[#ffb4a3] font-mono text-xs transition-colors cursor-pointer border border-[#ff5656]/10"
                  id={`btn-inquire-proj-${est.id}`}
                  title="Forward details to proposal inquiry setup"
                >
                  <Mail className="h-3.5 w-3.5 text-red-400" />
                  <span>Submit Inquiry</span>
                </button>

                {/* Delete */}
                <button
                  onClick={() => onDeleteEstimate(est.id)}
                  className="p-1.5 rounded hover:bg-red-500/10 text-gray-500 hover:text-red-500 cursor-pointer transition-colors"
                  id={`btn-delete-proj-${est.id}`}
                  title="Delete Snapshot Proposal"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>

              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
