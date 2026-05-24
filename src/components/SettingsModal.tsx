/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Settings, RefreshCw, X, ShieldAlert, Sparkles, Check } from 'lucide-react';
import { BaseRates } from '../types';
import { DEFAULT_BASE_RATES } from '../utils/pricing';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  baseRates: BaseRates;
  setBaseRates: React.Dispatch<React.SetStateAction<BaseRates>>;
}

export default function SettingsModal({
  isOpen,
  onClose,
  baseRates,
  setBaseRates
}: SettingsModalProps) {
  const [localRates, setLocalRates] = React.useState<BaseRates>({ ...baseRates });
  const [savedSuccess, setSavedSuccess] = React.useState(false);

  // Sync state if baseRates changes
  React.useEffect(() => {
    setLocalRates({ ...baseRates });
  }, [baseRates, isOpen]);

  if (!isOpen) return null;

  const handleResetToDefault = () => {
    setLocalRates({ ...DEFAULT_BASE_RATES });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setBaseRates({ ...localRates });
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  const handleInputChange = (key: keyof BaseRates, val: string | number) => {
    setLocalRates(prev => ({
      ...prev,
      [key]: val
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm" id="settings-overlay">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-[#1c1b1b] border border-white/10 rounded-2xl max-w-lg w-full shadow-2xl relative max-h-[90vh] overflow-y-auto"
        id="settings-modal-dialog"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <div className="flex items-center space-x-2">
            <Settings className="h-5 w-5 text-[#ff5656]" />
            <h3 className="font-sans text-lg font-bold text-white">Rate Configuration Settings</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="p-6 space-y-6">
          
          <div className="bg-[#0d0d0d] rounded-lg p-3 text-xs text-[#ffb780] border border-[#ff5656]/20 flex items-start space-x-2 leading-relaxed">
            <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-[#ff5656]" />
            <span>Editing these parameters scales cost computations for Webfluin Studio. Freelancer and Agency thresholds are computed dynamically based on multipliers of these rates.</span>
          </div>

          {/* SECTION 1: CURRENCY */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Currency Config</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-gray-300">Currency Symbol</label>
                <input
                  type="text"
                  value={localRates.currencySymbol}
                  onChange={(e) => handleInputChange('currencySymbol', e.target.value)}
                  placeholder="$"
                  className="w-full text-sm rounded bg-[#0d0d0d] px-3 py-2 text-white border border-white/10 focus:outline-none focus:border-[#ff5656]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-gray-300">Currency ISO Code</label>
                <input
                  type="text"
                  value={localRates.currency}
                  onChange={(e) => handleInputChange('currency', e.target.value)}
                  placeholder="USD"
                  className="w-full text-sm rounded bg-[#0d0d0d] px-3 py-2 text-white border border-white/10 focus:outline-none focus:border-[#ff5656]"
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: WEBFLUIN CORE RATES */}
          <div className="space-y-3 pt-3 border-t border-white/5">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Webfluin Studio Base Fees</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              
              {/* Design */}
              <div className="space-y-1.5">
                <label className="text-gray-300">Design Base</label>
                <input
                  type="number"
                  value={localRates.webfluinDesignBase}
                  onChange={(e) => handleInputChange('webfluinDesignBase', parseInt(e.target.value) || 0)}
                  className="w-full text-sm rounded bg-[#0d0d0d] px-3 py-2 text-white border border-white/10 focus:outline-none"
                />
              </div>

              {/* Dev Only */}
              <div className="space-y-1.5">
                <label className="text-gray-300">Dev Base</label>
                <input
                  type="number"
                  value={localRates.webfluinDevBase}
                  onChange={(e) => handleInputChange('webfluinDevBase', parseInt(e.target.value) || 0)}
                  className="w-full text-sm rounded bg-[#0d0d0d] px-3 py-2 text-white border border-white/10 focus:outline-none"
                />
              </div>

              {/* Both */}
              <div className="space-y-1.5">
                <label className="text-gray-300">Both Base</label>
                <input
                  type="number"
                  value={localRates.webfluinBothBase}
                  onChange={(e) => handleInputChange('webfluinBothBase', parseInt(e.target.value) || 0)}
                  className="w-full text-sm rounded bg-[#0d0d0d] px-3 py-2 text-white border border-white/10 focus:outline-none"
                />
              </div>

            </div>
          </div>

          {/* SECTION 3: RATES PER PAGE */}
          <div className="space-y-3 pt-3 border-t border-white/5">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Rates Per Page scale</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              
              {/* Design */}
              <div className="space-y-1.5">
                <label className="text-gray-300">Design Rate (/page)</label>
                <input
                  type="number"
                  value={localRates.webfluinDesignPageRate}
                  onChange={(e) => handleInputChange('webfluinDesignPageRate', parseInt(e.target.value) || 0)}
                  className="w-full text-sm rounded bg-[#0d0d0d] px-3 py-2 text-white border border-white/10 focus:outline-none"
                />
              </div>

              {/* Dev */}
              <div className="space-y-1.5">
                <label className="text-gray-300">Dev Rate (/page)</label>
                <input
                  type="number"
                  value={localRates.webfluinDevPageRate}
                  onChange={(e) => handleInputChange('webfluinDevPageRate', parseInt(e.target.value) || 0)}
                  className="w-full text-sm rounded bg-[#0d0d0d] px-3 py-2 text-white border border-white/10 focus:outline-none"
                />
              </div>

              {/* Both */}
              <div className="space-y-1.5">
                <label className="text-gray-300">Both Rate (/page)</label>
                <input
                  type="number"
                  value={localRates.webfluinBothPageRate}
                  onChange={(e) => handleInputChange('webfluinBothPageRate', parseInt(e.target.value) || 0)}
                  className="w-full text-sm rounded bg-[#0d0d0d] px-3 py-2 text-white border border-white/10 focus:outline-none"
                />
              </div>

            </div>
          </div>

          {/* SECTION 4: ADDONS & TIMELINES */}
          <div className="space-y-3 pt-3 border-t border-white/5">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Add-ons & Urgency Markups</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              
              <div className="space-y-1.5">
                <label className="text-[#ffb4a3]">Content Support</label>
                <input
                  type="number"
                  value={localRates.contentFlatRate}
                  onChange={(e) => handleInputChange('contentFlatRate', parseInt(e.target.value) || 0)}
                  className="w-full text-sm rounded bg-[#0d0d0d] px-3 py-2 text-white border border-white/10 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[#ffb4a3]">SEO Fee (/page)</label>
                <input
                  type="number"
                  value={localRates.seoPageRate}
                  onChange={(e) => handleInputChange('seoPageRate', parseInt(e.target.value) || 0)}
                  className="w-full text-sm rounded bg-[#0d0d0d] px-3 py-2 text-white border border-white/10 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[#ffb780]">7d Urgent (/page)</label>
                <input
                  type="number"
                  value={localRates.timeline7dPrefixRate}
                  onChange={(e) => handleInputChange('timeline7dPrefixRate', parseInt(e.target.value) || 0)}
                  className="w-full text-sm rounded bg-[#0d0d0d] px-3 py-2 text-white border border-white/10 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[#ffb780]">14d Fast (/page)</label>
                <input
                  type="number"
                  value={localRates.timeline14dPrefixRate}
                  onChange={(e) => handleInputChange('timeline14dPrefixRate', parseInt(e.target.value) || 0)}
                  className="w-full text-sm rounded bg-[#0d0d0d] px-3 py-2 text-white border border-white/10 focus:outline-none"
                />
              </div>

            </div>
          </div>

          {/* Foot Action row */}
          <div className="flex items-center justify-between border-t border-white/5 pt-6 mt-4">
            <button
              type="button"
              onClick={handleResetToDefault}
              className="flex items-center space-x-1 px-3 py-2 rounded text-xs text-[#ffb4a3] hover:text-[#ff5656] hover:bg-white/5 cursor-pointer transition-colors"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Reset Defaults</span>
            </button>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold rounded bg-white/5 hover:bg-white/10 text-white border border-white/10 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="relative px-5 py-2 text-xs font-bold rounded bg-gradient-to-r from-[#ff5656] to-[#ffb780] text-black transition-colors flex items-center justify-center cursor-pointer min-w-[100px]"
              >
                {savedSuccess ? (
                  <span className="flex items-center space-x-1">
                    <Check className="h-4 w-4" />
                    <span>Applied</span>
                  </span>
                ) : (
                  <span>Save Changes</span>
                )}
              </button>
            </div>
          </div>

        </form>

      </motion.div>
    </div>
  );
}
