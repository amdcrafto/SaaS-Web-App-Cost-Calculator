/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Send, 
  CheckCircle2, 
  HelpCircle, 
  FileCheck2, 
  Mail, 
  CalendarCheck, 
  ChevronRight, 
  ArrowLeft,
  Sparkles
} from 'lucide-react';
import { EstimateParams, PricingBreakdown, BaseRates, ProjectEstimate } from '../types';
import { calculateCosts, formatMoney, getServiceLabel, getTimelineLabel } from '../utils/pricing';

interface ContactTabProps {
  params: EstimateParams;
  baseRates: BaseRates;
  onSubmitInquiry: (clientData: { name: string; email: string; company?: string; notes?: string }) => void;
  selectedInquiryEstimate?: ProjectEstimate | null;
  onClearSelectedInquiry: () => void;
  setActiveTab: (tab: string) => void;
}

export default function ContactTab({
  params,
  baseRates,
  onSubmitInquiry,
  selectedInquiryEstimate,
  onClearSelectedInquiry,
  setActiveTab
}: ContactTabProps) {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [company, setCompany] = React.useState('');
  const [notes, setNotes] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);

  // If a specific saved project was forwarded for inquiry, use those parameters
  const activeParams = selectedInquiryEstimate 
    ? {
        service: selectedInquiryEstimate.service,
        pages: selectedInquiryEstimate.pages,
        helpWithContent: selectedInquiryEstimate.helpWithContent,
        seoOptimization: selectedInquiryEstimate.seoOptimization,
        timeline: selectedInquiryEstimate.timeline,
      }
    : params;

  const activeCosts: PricingBreakdown = calculateCosts(activeParams, baseRates);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim()) {
      onSubmitInquiry({
        name: name.trim(),
        email: email.trim(),
        company: company.trim() || undefined,
        notes: notes.trim() || undefined,
      });
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setCompany('');
    setNotes('');
    setSubmitted(false);
    onClearSelectedInquiry();
    setActiveTab('calculator');
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-10" id="contact-tab-view">
      
      {/* Tab Header banner */}
      <div className="text-center" id="contact-tab-head">
        <span className="font-mono text-xs tracking-widest text-[#ff5656] uppercase">KICKOFF CONSULTATION</span>
        <h2 className="font-sans text-3xl md:text-4xl font-extrabold text-white mt-1">Inquire & Pitch Your Project</h2>
        <p className="text-sm text-gray-400 mt-2 max-w-xl mx-auto">
          Preloaded with your custom estimation metrics. Submit your details to launch a prioritized discovery sprint with our engineering team.
        </p>
      </div>

      {!submitted ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SECTION: SUBMISSION FORM */}
          <div className="lg:col-span-7 bg-[#1c1b1b] rounded-2xl p-6 md:p-8 border border-white/5 space-y-6" id="contact-form-panel">
            
            {/* If checking out on top of a preset saved estimate */}
            {selectedInquiryEstimate && (
              <div className="bg-[#ff5656]/5 border border-[#ff5656]/20 rounded-xl p-4 flex items-center justify-between text-xs text-gray-300">
                <div className="flex items-center space-x-2">
                  <FileCheck2 className="h-5 w-5 text-[#ffb780]" />
                  <span>Forwarding snapshot configuration: <strong className="text-white">"{selectedInquiryEstimate.name}"</strong></span>
                </div>
                <button 
                  onClick={onClearSelectedInquiry}
                  className="text-gray-400 hover:text-white underline font-mono text-[10px] cursor-pointer"
                >
                  Reset parameters
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" id="inquiry-form-fields">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* NAME */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 block">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ahmad Hamadi"
                    className="w-full text-sm rounded-lg bg-[#0d0d0d] px-4 py-2.5 text-white border border-white/10 focus:outline-none focus:border-[#ff5656] transition-colors"
                  />
                </div>

                {/* COMPANY */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 block">Company Name</label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Acme Studio LLC"
                    className="w-full text-sm rounded-lg bg-[#0d0d0d] px-4 py-2.5 text-white border border-white/10 focus:outline-none focus:border-[#ff5656] transition-colors"
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-300 block">Contact Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. client@example.com"
                  className="w-full text-sm rounded-lg bg-[#0d0d0d] px-4 py-2.5 text-white border border-white/10 focus:outline-none focus:border-[#ff5656] transition-colors"
                />
              </div>

              {/* PROJECT NOTES BLOCK */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-300 block">Brief Project Outline / Requirements</label>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us about the features, goals, branding guidelines, or stack you have in mind..."
                  className="w-full text-sm rounded-lg bg-[#0d0d0d] px-4 py-3 text-white border border-white/10 focus:outline-none focus:border-[#ff5656] transition-colors resize-none"
                />
              </div>

              {/* SUBMIT ACTION BUTTON */}
              <button
                type="submit"
                id="btn-submit-inquiry-proposal"
                className="w-full flex items-center justify-center space-x-2 py-3.5 bg-gradient-to-r from-[#ff5656] to-[#ffb780] text-black font-semibold rounded-lg hover:opacity-95 hover:scale-[1.01] transition-all cursor-pointer"
              >
                <Send className="h-4.5 w-4.5" />
                <span>Submit Priority Inquiry</span>
              </button>

              <div className="text-[11px] text-gray-500 text-center leading-relaxed">
                By submitting this inquiry, you state intent to initiate an exploratory design review. No commitment is implied.
              </div>

            </form>

          </div>

          {/* RIGHT SECTION: ACTIVE CONFIG SUMMARY STAT CARD */}
          <div className="lg:col-span-5 bg-[#1c1b1b] border border-white/5 rounded-2xl p-6 md:p-8 space-y-6" id="contact-receipt-sticky">
            <h3 className="font-sans text-base font-semibold text-white border-b border-white/5 pb-2">
              Proposal Blueprint Snapshot
            </h3>

            {/* Spec items summaries */}
            <div className="space-y-3.5 text-xs text-gray-300">
              
              <div className="flex justify-between items-center py-1">
                <span className="text-gray-400">Services Highlight:</span>
                <span className="text-white font-semibold">{getServiceLabel(activeParams.service)}</span>
              </div>

              <div className="flex justify-between items-center py-1">
                <span className="text-gray-400">Total Scale:</span>
                <span className="text-white font-semibold font-mono">{activeParams.pages} Pages</span>
              </div>

              <div className="flex justify-between items-center py-1">
                <span className="text-gray-400">Turnaround Constraint:</span>
                <span className="text-white font-mono">{getTimelineLabel(activeParams.timeline)}</span>
              </div>

              {/* Addons lists */}
              <div className="py-2.5 border-t border-b border-white/5 space-y-1">
                <span className="text-gray-400 font-mono text-[10px] uppercase block mb-1">Add-ons Configured:</span>
                <div className="flex items-center space-x-2 justify-between">
                  <span className="text-gray-400">• Copywriting Content Support:</span>
                  <span className="font-mono text-white">{activeParams.helpWithContent ? 'Yes (+$300)' : 'No'}</span>
                </div>
                <div className="flex items-center space-x-2 justify-between">
                  <span className="text-gray-400">• Dynamic SEO Schema:</span>
                  <span className="font-mono text-white">{activeParams.seoOptimization ? `Yes (+$${activeParams.pages * baseRates.seoPageRate})` : 'No'}</span>
                </div>
              </div>

              {/* Final rate calculations */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between items-baseline">
                  <span className="text-gray-400">Standard Freelancer Charge:</span>
                  <span className="text-gray-400 line-through font-mono">{formatMoney(activeCosts.freelancerCost, baseRates.currencySymbol)}</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-gray-400">Agency Cost Threshold:</span>
                  <span className="text-gray-400 line-through font-mono">{formatMoney(activeCosts.agencyCost, baseRates.currencySymbol)}</span>
                </div>
                <div className="flex justify-between items-baseline pt-2 border-t border-white/5 text-white">
                  <span className="font-semibold text-[#ffb4a3]">Your Webfluin Quote:</span>
                  <span className="text-2xl font-bold font-mono text-white">
                    {formatMoney(activeCosts.webfluinCost, baseRates.currencySymbol)}
                  </span>
                </div>
              </div>

            </div>

            {/* Quality assurance banner */}
            <div className="p-4 rounded-xl bg-[#0d0d0d] text-[11px] leading-relaxed text-gray-400 space-y-2 border border-white/5">
              <span className="font-bold text-white block uppercase tracking-wider text-[10px]">WEBFLUIN studio guarantee</span>
              <p>We combine veteran code optimization with design speed to preserve your resources. You keep the copyright, code repo, and prototype source assets.</p>
            </div>

          </div>

        </div>
      ) : (
        /* SUCCESS SCREEN AFTER INQUIRY SUBMITTED */
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#1c1b1b] border border-white/10 rounded-2xl p-8 md:p-12 text-center max-w-2xl mx-auto space-y-6 shadow-2xl"
          id="contact-success-panel"
        >
          <div className="h-16 w-16 bg-gradient-to-tr from-[#ff5656] to-[#ffb780] rounded-full flex items-center justify-center mx-auto shadow-lg shadow-[#ff5656]/20">
            <CheckCircle2 className="h-8 w-8 text-black stroke-[2.5px]" />
          </div>

          <div className="space-y-2">
            <h3 className="font-sans text-2xl md:text-3xl font-extrabold text-white">Inquiry Forwarded Successfully</h3>
            <p className="text-gray-400 text-sm max-w-md mx-auto leading-relaxed">
              Hey <strong className="text-white">{name}</strong>, we have cataloged your cost model config and saved the blueprint record on your workspace.
            </p>
          </div>

          {/* NEXT ROADMAP CHECKLIST */}
          <div className="bg-[#0d0d0d] rounded-xl p-5 text-left border border-white/5 space-y-4 max-w-lg mx-auto">
            <span className="font-mono text-[10px] tracking-widest text-[#ff5656] uppercase block">
              NEXT KICKOFF ROADMAP STEPS:
            </span>
            
            <div className="space-y-3.5 text-xs text-gray-300">
              <div className="flex items-start space-x-2.5">
                <div className="h-5 w-5 rounded-full bg-emerald-950/40 text-[#22c55e] flex items-center justify-center font-bold text-[10px] border border-emerald-500/20 shrink-0">1</div>
                <div>
                  <strong className="text-white">Receipt Cataloged:</strong> A copy with tracking ID was compiled and assigned to workspace <span className="text-[#ffb780] font-mono">#{Math.floor(1000 + Math.random() * 9000)}</span>.
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <div className="h-5 w-5 rounded-full bg-emerald-950/40 text-[#22c55e] flex items-center justify-center font-bold text-[10px] border border-emerald-500/20 shrink-0">2</div>
                <div>
                  <strong className="text-white">Sprint Outline:</strong> An engineer will synthesize initial UX sketches according to your <strong className="text-white">{activeParams.pages} Pages</strong> layout parameters.
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <div className="h-5 w-5 rounded-full bg-emerald-950/40 text-[#22c55e] flex items-center justify-center font-bold text-[10px] border border-emerald-500/20 shrink-0">3</div>
                <div>
                  <strong className="text-white">Virtual Kickoff:</strong> Check your inbox (<strong className="text-[#ffb780]">{email}</strong>) within the next 8 working hours for calendar scheduling links.
                </div>
              </div>
            </div>
          </div>

          {/* BACK OUT BUTTON */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={handleReset}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-3 rounded-lg border border-white/10 hover:bg-white/5 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 text-gray-400" />
              <span>Configure Another Snap</span>
            </button>
            <button
              onClick={() => {
                setSubmitted(false);
                onClearSelectedInquiry();
                setActiveTab('projects');
              }}
              className="w-full sm:w-auto flex items-center justify-center space-x-1.5 px-6 py-3 rounded-lg bg-gradient-to-r from-[#ff5656] to-[#ffb780] text-black text-xs font-semibold cursor-pointer hover:opacity-95"
            >
              <span>View Saved Blueprints</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

        </motion.div>
      )}

    </div>
  );
}
