/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Sparkles, TrendingDown, Layers, FileText, ArrowRight, Save, ShieldCheck } from 'lucide-react';
import { BaseRates, EstimateParams, PricingBreakdown } from '../types';
import { calculateCosts, formatMoney } from '../utils/pricing';

interface CalculatorTabProps {
  params: EstimateParams;
  setParams: React.Dispatch<React.SetStateAction<EstimateParams>>;
  baseRates: BaseRates;
  onSaveEstimate: (name: string) => void;
  onStartProject: () => void;
}

export default function CalculatorTab({
  params,
  setParams,
  baseRates,
  onSaveEstimate,
  onStartProject
}: CalculatorTabProps) {
  const [estimateName, setEstimateName] = React.useState('');
  const [showSaveModal, setShowSaveModal] = React.useState(false);
  const costs: PricingBreakdown = calculateCosts(params, baseRates);

  // Quick state toggling helpers
  const handleServiceChange = (service: 'design' | 'development' | 'both') => {
    setParams(prev => ({ ...prev, service }));
  };

  const handleTimelineChange = (timeline: '7days' | '14days' | 'regular') => {
    setParams(prev => ({ ...prev, timeline }));
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setParams(prev => ({ ...prev, pages: parseInt(e.target.value) || 1 }));
  };

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (estimateName.trim()) {
      onSaveEstimate(estimateName.trim());
      setEstimateName('');
      setShowSaveModal(false);
    }
  };

  // Savings markup
  const percentAgencySaved = costs.agencyCost > 0 
    ? Math.round((costs.savingsVsAgency / costs.agencyCost) * 100) 
    : 0;

  return (
    <div className="w-full" id="calculator-tab-view">
      
      {/* Header Info */}
      <div className="text-center mb-12" id="calc-intro-hero">
        <span className="font-mono text-xs tracking-widest text-[#ffb4a3] uppercase mb-3 block">
          PROJECT ESTIMATION CALCULATOR
        </span>
        <h1 className="font-sans text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
          Get premium work done within <br />
          <span className="bg-gradient-to-r from-[#ff5656] to-[#ffb780] bg-clip-text text-transparent">
            your perfect budget
          </span>
        </h1>
        <p className="mt-4 text-gray-400 text-sm md:text-base max-w-2xl mx-auto">
          Tailor your feature backlog, scale pages dynamically, and evaluate direct savings comparison with agencies or independent contractors instantly.
        </p>
      </div>

      {/* Main Grid: Left inputs, Right estimate cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-start">
        
        {/* LEFT COLUMN: PARAMETER INGREDIENTS */}
        <div className="lg:col-span-7 bg-[#1c1b1b] rounded-2xl p-6 md:p-8 border border-white/5 space-y-8" id="calc-inputs-panel">
          
          {/* SERVICE SELECTION */}
          <div className="space-y-4" id="section-service-select animate-fade-in">
            <h3 className="font-sans text-lg font-semibold text-white">
              What kind of service do you need?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* DESIGN */}
              <button
                type="button"
                id="service-chip-design"
                onClick={() => handleServiceChange('design')}
                className={`relative flex items-center justify-between p-4 rounded-xl border text-left transition-all hover:bg-white/5 cursor-pointer ${
                  params.service === 'design' 
                    ? 'border-[#ff5656] bg-gradient-to-br from-[#ff5656]/5 to-transparent' 
                    : 'border-white/10 bg-transparent'
                }`}
              >
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-white block">Design</span>
                  <span className="text-[11px] text-gray-500 font-mono">Visual Prototype</span>
                </div>
                <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                  params.service === 'design' ? 'border-[#ff5656] bg-[#ff5656]/20' : 'border-gray-500'
                }`}>
                  {params.service === 'design' && <div className="h-1.5 w-1.5 rounded-full bg-[#ff5656]" />}
                </div>
              </button>

              {/* DEVELOPMENT */}
              <button
                type="button"
                id="service-chip-development"
                onClick={() => handleServiceChange('development')}
                className={`relative flex items-center justify-between p-4 rounded-xl border text-left transition-all hover:bg-white/5 cursor-pointer ${
                  params.service === 'development' 
                    ? 'border-[#ff5656] bg-gradient-to-br from-[#ff5656]/5 to-transparent' 
                    : 'border-white/10 bg-transparent'
                }`}
              >
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-white block">Development</span>
                  <span className="text-[11px] text-gray-500 font-mono">Functional Code</span>
                </div>
                <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                  params.service === 'development' ? 'border-[#ff5656] bg-[#ff5656]/20' : 'border-gray-500'
                }`}>
                  {params.service === 'development' && <div className="h-1.5 w-1.5 rounded-full bg-[#ff5656]" />}
                </div>
              </button>

              {/* BOTH (GRADIENT ACTION HIGHLIGHT) */}
              <button
                type="button"
                id="service-chip-both"
                onClick={() => handleServiceChange('both')}
                className={`relative flex items-center justify-between p-4 rounded-xl border text-left transition-all hover:bg-white/5 cursor-pointer ${
                  params.service === 'both' 
                    ? 'border-[#ff5656] bg-[#ff5656]/10' 
                    : 'border-white/10 bg-transparent'
                }`}
              >
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-white block flex items-center space-x-1">
                    <span>Both</span>
                    <Sparkles className="h-3 w-3 text-[#ffb780]" />
                  </span>
                  <span className="text-[11px] text-gray-500 font-mono">End-to-End App</span>
                </div>
                <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                  params.service === 'both' ? 'border-[#ff5656] bg-[#ff5656]/20' : 'border-gray-500'
                }`}>
                  {params.service === 'both' && <div className="h-1.5 w-1.5 rounded-full bg-[#ff5656]" />}
                </div>
              </button>

            </div>
          </div>

          {/* PAGES SLIDER */}
          <div className="space-y-4" id="section-pages-slider">
            <div className="flex items-center justify-between">
              <h3 className="font-sans text-lg font-semibold text-white">
                How many pages?
              </h3>
              <div className="flex items-center space-x-2">
                {/* Numeric quick switcher inputs instead of static labels */}
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={params.pages}
                  onChange={(e) => {
                    const val = Math.min(50, Math.max(1, parseInt(e.target.value) || 1));
                    setParams(p => ({ ...p, pages: val }));
                  }}
                  className="w-14 text-center px-1 py-1 rounded bg-[#0d0d0d] text-sm text-[#ff5656] font-mono border border-white/10 focus:outline-none focus:border-[#ff5656]"
                />
                <span className="font-sans font-semibold text-sm text-[#ff5656]">Pages</span>
              </div>
            </div>
            
            <div className="relative pt-4">
              <input
                id="slider-pages-count"
                type="range"
                min="1"
                max="30"
                value={params.pages}
                onChange={handleSliderChange}
                className="w-full h-1.5 bg-[#0d0d0d] rounded-lg appearance-none cursor-pointer accent-[#ff5656]"
              />
              <div className="flex items-center justify-between text-[11px] text-gray-500 font-mono mt-2">
                <span>1 Page</span>
                <span>15 Pages</span>
                <span>30 Pages</span>
              </div>
            </div>
          </div>

          {/* ADD-ONS SECTION */}
          <div className="space-y-4" id="section-addons">
            <h3 className="font-sans text-lg font-semibold text-white">
              Need any add-ons?
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* HELP WITH CONTENT */}
              <label 
                className={`flex items-center p-4 rounded-xl border cursor-pointer transition-all hover:bg-white/5 select-none ${
                  params.helpWithContent ? 'border-semibold border-white/20 bg-white/5' : 'border-white/10 bg-transparent'
                }`}
                id="addon-label-content"
              >
                <div className="relative flex items-center justify-center mr-3">
                  <input
                    type="checkbox"
                    checked={params.helpWithContent}
                    onChange={(e) => setParams(prev => ({ ...prev, helpWithContent: e.target.checked }))}
                    className="sr-only"
                    id="checkbox-help-with-content"
                  />
                  <div className={`h-5 w-5 rounded border flex items-center justify-center transition-colors ${
                    params.helpWithContent ? 'bg-[#ff5656] border-[#ff5656]' : 'border-gray-500 bg-transparent'
                  }`}>
                    {params.helpWithContent && <Check className="h-3.5 w-3.5 text-black stroke-[3px]" />}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-gray-200">Help with content</div>
                  <div className="text-[11px] text-gray-500 font-mono">Copywriting & Asset collection (+{formatMoney(baseRates.contentFlatRate, baseRates.currencySymbol)})</div>
                </div>
              </label>

              {/* SEO OPTIMIZATION */}
              <label 
                className={`flex items-center p-4 rounded-xl border cursor-pointer transition-all hover:bg-white/5 select-none ${
                  params.seoOptimization ? 'border-semibold border-white/20 bg-white/5' : 'border-white/10 bg-transparent'
                }`}
                id="addon-label-seo"
              >
                <div className="relative flex items-center justify-center mr-3">
                  <input
                    type="checkbox"
                    checked={params.seoOptimization}
                    onChange={(e) => setParams(prev => ({ ...prev, seoOptimization: e.target.checked }))}
                    className="sr-only"
                    id="checkbox-seo-opt"
                  />
                  <div className={`h-5 w-5 rounded border flex items-center justify-center transition-colors ${
                    params.seoOptimization ? 'bg-[#ff5656] border-[#ff5656]' : 'border-gray-500 bg-transparent'
                  }`}>
                    {params.seoOptimization && <Check className="h-3.5 w-3.5 text-black stroke-[3px]" />}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-gray-200">SEO optimization</div>
                  <div className="text-[11px] text-gray-500 font-mono">Meta mapping & Performance schema (+{formatMoney(baseRates.seoPageRate, baseRates.currencySymbol)}/page)</div>
                </div>
              </label>

            </div>
          </div>

          {/* EXPECTED TIMELINE */}
          <div className="space-y-4" id="section-timeline">
            <h3 className="font-sans text-lg font-semibold text-white">
              Expected timeline
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* 7 DAYS EXTRA */}
              <button
                type="button"
                id="timeline-chip-7days"
                onClick={() => handleTimelineChange('7days')}
                className={`relative flex items-center justify-between p-4 rounded-xl border text-left transition-all hover:bg-white/5 cursor-pointer ${
                  params.timeline === '7days' 
                    ? 'border-[#ff5656] bg-gradient-to-br from-[#ff5656]/5 to-transparent' 
                    : 'border-white/10 bg-transparent'
                }`}
              >
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-white block">7 Days</span>
                  <span className="text-[11px] text-gray-500 font-mono">+{formatMoney(baseRates.timeline7dPrefixRate, baseRates.currencySymbol)}/page</span>
                </div>
                <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                  params.timeline === '7days' ? 'border-[#ff5656] bg-[#ff5656]/20' : 'border-gray-500'
                }`}>
                  {params.timeline === '7days' && <div className="h-1.5 w-1.5 rounded-full bg-[#ff5656]" />}
                </div>
              </button>

              {/* 14 DAYS RAPID */}
              <button
                type="button"
                id="timeline-chip-14days"
                onClick={() => handleTimelineChange('14days')}
                className={`relative flex items-center justify-between p-4 rounded-xl border text-left transition-all hover:bg-white/5 cursor-pointer ${
                  params.timeline === '14days' 
                    ? 'border-[#ff5656] bg-gradient-to-br from-[#ff5656]/5 to-transparent' 
                    : 'border-white/10 bg-transparent'
                }`}
              >
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-white block">14 Days</span>
                  <span className="text-[11px] text-gray-500 font-mono">+{formatMoney(baseRates.timeline14dPrefixRate, baseRates.currencySymbol)}/page</span>
                </div>
                <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                  params.timeline === '14days' ? 'border-[#ff5656] bg-[#ff5656]/20' : 'border-gray-500'
                }`}>
                  {params.timeline === '14days' && <div className="h-1.5 w-1.5 rounded-full bg-[#ff5656]" />}
                </div>
              </button>

              {/* REGULAR TIMELINE */}
              <button
                type="button"
                id="timeline-chip-regular"
                onClick={() => handleTimelineChange('regular')}
                className={`relative flex items-center justify-between p-4 rounded-xl border text-left transition-all hover:bg-white/5 cursor-pointer ${
                  params.timeline === 'regular' 
                    ? 'border-[#ff5656] bg-gradient-to-br from-[#ff5656]/5 to-transparent' 
                    : 'border-white/10 bg-transparent'
                }`}
              >
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-white block">Regular</span>
                  <span className="text-[11px] text-gray-500 font-mono">Standard timeline</span>
                </div>
                <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                  params.timeline === 'regular' ? 'border-[#ff5656] bg-[#ff5656]/20' : 'border-gray-500'
                }`}>
                  {params.timeline === 'regular' && <div className="h-1.5 w-1.5 rounded-full bg-[#ff5656]" />}
                </div>
              </button>

            </div>
          </div>

          {/* SAVE WORK CTAS */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/5">
            <span className="text-xs text-gray-500 flex items-center space-x-1">
              <ShieldCheck className="h-4 w-4 text-[#ffb780]" />
              <span>Prices computed in real-time according to workspace rules.</span>
            </span>
            <button
              onClick={() => setShowSaveModal(true)}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-semibold cursor-pointer border border-white/10 transition-colors"
              id="cta-save-estimate-configs"
            >
              <Save className="h-4 w-4 text-gray-400" />
              <span>Save Estimate Configuration</span>
            </button>
          </div>

        </div>

        {/* RIGHT COLUMN: COMPARATIVE COST OUTPUTS CARD */}
        <div className="lg:col-span-5 space-y-6" id="calc-outputs-panel-group">
          
          <div className="bg-[#1c1b1b] rounded-2xl p-6 md:p-8 border border-white/5 space-y-6">
            <h3 className="font-sans text-lg font-semibold text-white">
              Estimated Cost
            </h3>
            
            {/* CARD 1: TYPICAL AGENCY CHARGES */}
            <div 
              className="bg-[#0e0e0e] border border-white/5 rounded-xl p-5 hover:border-white/10 transition-all"
              id="cost-card-agency"
            >
              <span className="font-mono text-[10px] tracking-widest text-gray-500 uppercase block mb-1">
                TYPICAL AGENCY CHARGES MINIMUM
              </span>
              <div className="text-2xl md:text-3xl font-sans font-bold text-gray-300">
                {formatMoney(costs.agencyCost, baseRates.currencySymbol)}
              </div>
            </div>

            {/* CARD 2: REGULAR FREELANCER CHARGES */}
            <div 
              className="bg-[#0e0e0e] border border-white/5 rounded-xl p-5 hover:border-white/10 transition-all"
              id="cost-card-freelancer"
            >
              <span className="font-mono text-[10px] tracking-widest text-gray-500 uppercase block mb-1">
                REGULAR FREELANCER CHARGES MINIMUM
              </span>
              <div className="text-2xl md:text-3xl font-sans font-bold text-gray-300">
                {formatMoney(costs.freelancerCost, baseRates.currencySymbol)}
              </div>
            </div>

            {/* CARD 3: WITH WEBFLUIN STUDIO (OUR OFFER) */}
            <div 
              className="relative p-0.5 rounded-xl bg-gradient-to-tr from-[#ff5656]/40 via-transparent to-[#ffb780]/40 overflow-hidden shadow-xl"
              id="cost-card-webfluin"
            >
              <div className="bg-[#201f1f] p-6 rounded-[10px] space-y-4">
                <div>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-mono font-semibold tracking-wider text-[#ffb780] bg-[#ffb780]/10 uppercase mb-2">
                    Guaranteed Rate Savings
                  </span>
                  <span className="font-mono text-[10px] tracking-widest text-gray-400 uppercase block">
                    WITH WEBFLUIN STUDIO
                  </span>
                </div>
                
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl md:text-4.5xl font-sans font-extrabold text-white tracking-tight">
                    {formatMoney(costs.webfluinCost, baseRates.currencySymbol)}
                  </span>
                  <span className="font-mono text-xs text-[#ffb4a3] font-medium">USD</span>
                </div>

                <div className="bg-[#0d0d0d]/40 rounded-lg p-3 text-xs leading-relaxed space-y-2">
                  <div className="flex items-center space-x-1.5 text-gray-300 font-medium">
                    <TrendingDown className="h-4 w-4 text-[#ff5656]" />
                    <span>Save {formatMoney(costs.savingsVsAgency, baseRates.currencySymbol)} ({percentAgencySaved}%) vs Agency rates</span>
                  </div>
                </div>

                {/* DYNAMIC BLUEPRINT REVEAL */}
                <button
                  type="button"
                  id="btn-trigger-proposal-flow"
                  onClick={onStartProject}
                  className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-lg bg-gradient-to-r from-[#ff5656] to-[#ffb780] text-black font-semibold hover:opacity-90 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer shadow-lg shadow-[#ff5656]/10"
                >
                  <span>Start Project</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

          </div>

          {/* Quick Stats Helper Card */}
          <div className="rounded-xl border border-white/5 bg-[#131313] p-5 text-xs text-gray-400 space-y-2 leading-relaxed">
            <span className="font-bold text-white block mb-1">What happens when I click Start Project?</span>
            <p>You'll be directed to our project planner dashboard where you can request a real-time consultation. The current configuration containing service breakdown ({params.service.toUpperCase()}), size ({params.pages} Pages), and timeline settings will be seamlessly embedded into our proposal workspace.</p>
          </div>

        </div>

      </div>

      {/* SAVE CONFIG MODULE MODAL */}
      <AnimatePresence>
        {showSaveModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#1c1b1b] border border-white/10 p-6 md:p-8 rounded-2xl max-w-md w-full shadow-2xl relative"
            >
              <h3 className="font-sans text-xl font-bold text-white mb-2">Save Estimation Configuration</h3>
              <p className="text-gray-400 text-xs mb-6 leading-relaxed">
                Add this calculation snapshot to your historical dashboard workspace to track cost differences or revisit options.
              </p>

              <form onSubmit={handleSaveSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1.5">Project / Client Name</label>
                  <input
                    type="text"
                    required
                    value={estimateName}
                    onChange={(e) => setEstimateName(e.target.value)}
                    placeholder="e.g. My SaaS Dashboard Prototype"
                    className="w-full text-sm rounded-lg bg-[#0d0d0d] px-4 py-2.5 text-white border border-white/10 focus:outline-none focus:border-[#ff5656]"
                  />
                </div>

                <div className="flex items-center space-x-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowSaveModal(false)}
                    className="flex-1 py-2.5 rounded-lg border border-white/10 text-white text-xs font-semibold hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-lg bg-gradient-to-r from-[#ff5656] to-[#ffb780] text-black text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Save to Workspace
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
