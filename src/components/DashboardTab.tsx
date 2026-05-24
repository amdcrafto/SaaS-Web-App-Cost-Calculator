/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  DollarSign, 
  TrendingUp, 
  Sparkles, 
  Calendar, 
  Trash2, 
  ExternalLink, 
  BarChart3, 
  HeartHandshake, 
  Zap,
  ArrowRight
} from 'lucide-react';
import { ProjectEstimate, BaseRates } from '../types';
import { calculateCosts, formatMoney, getServiceLabel } from '../utils/pricing';

interface DashboardTabProps {
  savedEstimates: ProjectEstimate[];
  onDeleteEstimate: (id: string) => void;
  onLoadEstimate: (id: string) => void;
  baseRates: BaseRates;
  setActiveTab: (tab: string) => void;
}

export default function DashboardTab({
  savedEstimates,
  onDeleteEstimate,
  onLoadEstimate,
  baseRates,
  setActiveTab
}: DashboardTabProps) {
  const [activeChartPages, setActiveChartPages] = React.useState<number>(10);

  // Derive stats
  const totalSaved = savedEstimates.length;
  
  // Averages
  const avgCost = totalSaved > 0 
    ? Math.round(savedEstimates.reduce((acc, curr) => acc + curr.webfluinCost, 0) / totalSaved)
    : 0;

  // Let's compute average savings vs agencies for all saved estimates
  const totalSavingsAgency = savedEstimates.reduce((acc, curr) => acc + (curr.agencyCost - curr.webfluinCost), 0);
  const totalSavingsFreelancer = savedEstimates.reduce((acc, curr) => acc + (curr.freelancerCost - curr.webfluinCost), 0);

  // Generate chart data lines programmatically for active configuration
  const pageMarks = [1, 5, 10, 15, 20, 25, 30];
  const activeParamsExample = {
    service: 'both' as const,
    pages: activeChartPages,
    helpWithContent: false,
    seoOptimization: false,
    timeline: 'regular' as const
  };

  const currentChartPointCosts = calculateCosts(activeParamsExample, baseRates);

  return (
    <div className="w-full space-y-10" id="dashboard-tab-view">
      
      {/* Overview Head */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4" id="dash-header">
        <div>
          <span className="font-mono text-xs tracking-widest text-[#ff5656] uppercase">CORE METRICS REPORT</span>
          <h2 className="font-sans text-3xl font-extrabold text-white mt-1">Analytics Dashboard</h2>
        </div>
        <div className="text-xs text-gray-400 max-w-sm text-left md:text-right">
          Monitoring configurations and pricing spreads with client-side persistence in <span className="text-[#ffb780] font-mono">localStorage</span>.
        </div>
      </div>

      {/* KPI GRID CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="dash-kpi-grid">
        
        {/* KPI 1: SAVED SNAPSHOTS */}
        <div className="bg-[#1c1b1b] border border-white/5 rounded-xl p-6 relative overflow-hidden">
          <div className="absolute right-4 top-4 h-12 w-12 rounded-lg bg-white/5 flex items-center justify-center">
            <BarChart3 className="h-6 w-6 text-[#ff5656]" />
          </div>
          <span className="text-xs text-gray-400 font-mono block">Proposals Concocted</span>
          <div className="text-4xl font-sans font-extrabold text-white mt-2 mb-1">
            {totalSaved}
          </div>
          <p className="text-xs text-gray-500 leading-relaxed mt-2 uppercase tracking-wide">
            SAVED CONFIG Snapshots
          </p>
        </div>

        {/* KPI 2: AVG ESTIMATION VALUE */}
        <div className="bg-[#1c1b1b] border border-white/5 rounded-xl p-6 relative overflow-hidden">
          <div className="absolute right-4 top-4 h-12 w-12 rounded-lg bg-white/5 flex items-center justify-center">
            <DollarSign className="h-6 w-6 text-[#ffb780]" />
          </div>
          <span className="text-xs text-gray-400 font-mono block">Average Webfluin Cost</span>
          <div className="text-4xl font-sans font-extrabold text-white mt-2 mb-1">
            {formatMoney(avgCost, baseRates.currencySymbol)}
          </div>
          <p className="text-xs text-gray-500 leading-relaxed mt-2 uppercase tracking-wide">
            Typical Project Size
          </p>
        </div>

        {/* KPI 3: SAVINGS ACROSS PROJECTS */}
        <div className="bg-gradient-to-br from-[#ff5656]/10 to-transparent border border-white/10 rounded-xl p-6 relative overflow-hidden">
          <div className="absolute right-4 top-4 h-12 w-12 rounded-lg bg-[#ff5656]/15 flex items-center justify-center">
            <TrendingUp className="h-6 w-6 text-[#ffb4a3]" />
          </div>
          <span className="text-xs text-gray-400 font-mono block">Retained Budget (vs Agency)</span>
          <div className="text-4xl font-sans font-extrabold text-[#ffb4a3] mt-2 mb-1 select-all">
            {formatMoney(totalSavingsAgency, baseRates.currencySymbol)}
          </div>
          <p className="text-xs text-gray-500 mt-2 uppercase tracking-wide leading-relaxed">
            saved capital across {totalSaved} runs
          </p>
        </div>

      </div>

      {/* VISUAL CHART AREA: Cost Progression Comparison Curves */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="dash-visualizations-section">
        
        {/* CHART CURVE CANVAS */}
        <div className="lg:col-span-8 bg-[#1c1b1b] border border-white/5 rounded-2xl p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/5 pb-4">
            <div>
              <h3 className="text-lg font-semibold text-white">How Pricing Scales By Page Volume</h3>
              <p className="text-xs text-gray-400 mt-0.5">Comparing dynamic service curves (Design + Development, standard speed)</p>
            </div>
            <div className="flex items-center space-x-1 font-mono text-[10px]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444] mr-1" /> <span className="text-gray-400 mr-3">Agency</span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#f97316] mr-1" /> <span className="text-gray-400 mr-3">Freelancer</span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e] mr-1" /> <span className="text-gray-400">Webfluin</span>
            </div>
          </div>

          {/* Core SVG Chart Box */}
          <div className="relative pt-2">
            
            {/* Dynamic Slider over chart to explore data */}
            <div className="flex items-center justify-between mb-4 bg-[#0d0d0d] p-3 rounded-xl border border-white/5">
              <span className="text-xs font-semibold text-gray-300">Explore cost structure at page size:</span>
              <div className="flex items-center space-x-4">
                <input 
                  type="range"
                  min="1"
                  max="30"
                  value={activeChartPages}
                  onChange={(e) => setActiveChartPages(parseInt(e.target.value))}
                  className="w-32 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#ff5656]"
                />
                <span className="text-xs font-mono font-bold text-[#ffb780]">{activeChartPages} Pages</span>
              </div>
            </div>

            {/* Simulated Chart Bars/Line comparisons for visual feedback */}
            <div className="space-y-4">
              
              {/* Line 1: Agency */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono text-gray-400">
                  <span>Traditional Agency Cost</span>
                  <span className="text-red-400 font-bold">{formatMoney(currentChartPointCosts.agencyCost, baseRates.currencySymbol)}</span>
                </div>
                <div className="h-8 bg-[#0d0d0d] rounded-lg overflow-hidden relative border border-white/5 flex items-center px-3">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, (currentChartPointCosts.agencyCost / 12000) * 100)}%` }}
                    transition={{ type: 'spring', duration: 0.8 }}
                    className="absolute top-0 bottom-0 left-0 bg-red-900/30 border-r-2 border-red-500" 
                  />
                  <span className="z-10 font-mono text-[10px] text-gray-500 uppercase tracking-widest pl-1">PREMIUM OVERHEAD</span>
                </div>
              </div>

              {/* Line 2: Freelancer */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono text-gray-400">
                  <span>Regular Independent Freelancer</span>
                  <span className="text-orange-400 font-bold">{formatMoney(currentChartPointCosts.freelancerCost, baseRates.currencySymbol)}</span>
                </div>
                <div className="h-8 bg-[#0d0d0d] rounded-lg overflow-hidden relative border border-white/5 flex items-center px-3">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, (currentChartPointCosts.freelancerCost / 12000) * 100)}%` }}
                    transition={{ type: 'spring', duration: 0.8 }}
                    className="absolute top-0 bottom-0 left-0 bg-orange-900/30 border-r-2 border-orange-500" 
                  />
                  <span className="z-10 font-mono text-[10px] text-gray-500 uppercase tracking-widest pl-1">FREELANCE CONTRACTING</span>
                </div>
              </div>

              {/* Line 3: Webfluin Studio */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono text-gray-400">
                  <span>Webfluin Studio Cost (Optimized Delivery)</span>
                  <span className="text-[#ffb780] font-bold">{formatMoney(currentChartPointCosts.webfluinCost, baseRates.currencySymbol)}</span>
                </div>
                <div className="h-10 bg-[#0d0d0d] rounded-lg overflow-hidden relative border border-[#ff5656]/20 flex items-center px-4">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, (currentChartPointCosts.webfluinCost / 12000) * 100)}%` }}
                    transition={{ type: 'spring', duration: 0.8 }}
                    className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-emerald-950/40 to-emerald-900/40 border-r-2 border-[#22c55e]" 
                  />
                  <div className="z-10 w-full flex items-center justify-between text-[11px] font-semibold text-[#ffb4a3]">
                    <span className="uppercase tracking-widest font-mono">MAXIMUM SAVINGS ZONE</span>
                    <span className="bg-[#ff5656]/10 px-2 py-0.5 rounded text-[9px] text-[#ff5656] font-mono">SAVE {formatMoney(currentChartPointCosts.savingsVsAgency, baseRates.currencySymbol)} vs Agency</span>
                  </div>
                </div>
              </div>

            </div>

            <div className="pt-6 text-center">
              <p className="text-xs text-gray-500 leading-relaxed max-w-lg mx-auto">
                Webfluin reduces operating variables by leveraging serverless frameworks and visual design components, achieving average production efficiency of <span className="font-bold text-white font-mono">60% savings</span>.
              </p>
            </div>

          </div>

        </div>

        {/* SIDE COLUMN: QUICK RECENT RUNS PANEL */}
        <div className="lg:col-span-4 bg-[#1c1b1b] border border-white/5 rounded-2xl p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="border-b border-white/5 pb-3">
              <h3 className="text-base font-semibold text-white flex items-center space-x-1.5">
                <Zap className="h-4 w-4 text-[#ffb780]" />
                <span>Recent Snaps</span>
              </h3>
              <p className="text-[11px] text-gray-500 mt-0.5">Quickly swap and load configurations</p>
            </div>

            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
              {savedEstimates.length === 0 ? (
                <div className="p-8 text-center text-xs text-gray-500 space-y-3">
                  <HeartHandshake className="h-8 w-8 text-gray-600 mx-auto" />
                  <p>No snapshots stored yet.</p>
                  <button
                    onClick={() => setActiveTab('calculator')}
                    className="text-xs text-[#ff5656] hover:underline hover:text-[#ffb4a3] font-semibold cursor-pointer"
                  >
                    Launch Calculator
                  </button>
                </div>
              ) : (
                savedEstimates.slice(0, 4).map((est) => (
                  <div 
                    key={est.id}
                    className="group bg-[#0d0d0d] p-3 rounded-lg border border-white/5 hover:border-[#ff5656]/30 transition-all text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white truncate max-w-[140px]">{est.name}</span>
                      <span className="text-[10px] text-gray-500 font-mono truncate">{new Date(est.createdAt).toLocaleDateString()}</span>
                    </div>
                    
                    <div className="flex items-center justify-between text-[11px] text-gray-400 mt-2">
                      <span>{getServiceLabel(est.service)} • {est.pages}p</span>
                      <span className="font-mono text-white font-bold">{formatMoney(est.webfluinCost, baseRates.currencySymbol)}</span>
                    </div>

                    <div className="flex items-center justify-between pt-2 mt-2 border-t border-white/5 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => onLoadEstimate(est.id)}
                        className="text-[#ffb780] hover:underline flex items-center space-x-0.5 cursor-pointer"
                        title="Load configuration parameters into the calculator"
                      >
                        <ExternalLink className="h-3 w-3" />
                        <span>Load Snap</span>
                      </button>
                      <button
                        onClick={() => onDeleteEstimate(est.id)}
                        className="text-red-400 hover:text-red-500 cursor-pointer"
                        title="Delete snapshot"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Bottom Action CTA */}
          <button
            onClick={() => setActiveTab('calculator')}
            className="w-full flex items-center justify-center space-x-1.5 py-3 rounded-lg border border-[#ff5656]/20 bg-transparent text-[#ffb4a3] text-xs font-semibold hover:bg-white/5 hover:border-[#ff5656]/40 transition-colors pointer-events-auto cursor-pointer"
          >
            <span>Back to Calculator</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

        </div>

      </div>

    </div>
  );
}
