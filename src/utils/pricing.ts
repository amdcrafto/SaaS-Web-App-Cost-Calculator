/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BaseRates, EstimateParams, PricingBreakdown, ServiceType, TimelineType } from '../types';

export const DEFAULT_BASE_RATES: BaseRates = {
  currency: 'USD',
  currencySymbol: '$',
  
  // Webfluin Studio Custom Pricing Tier (Matched exactly to photo: 5 pages, Both = $1,500)
  webfluinDesignBase: 300,
  webfluinDesignPageRate: 100,
  webfluinDevBase: 450,
  webfluinDevPageRate: 150,
  webfluinBothBase: 500,
  webfluinBothPageRate: 200,
  
  // Addons & Timelines
  contentFlatRate: 300, // Flat content assistance fee
  seoPageRate: 50,      // SEO cost is $50/page
  timeline7dPrefixRate: 100,  // Quick turnaround 7 Days is +$100/page
  timeline14dPrefixRate: 25,  // Fast turnaround 14 Days is +$25/page
};

/**
 * Calculates estimation outputs based on current parameters and backing rates.
 */
export function calculateCosts(params: EstimateParams, rates: BaseRates = DEFAULT_BASE_RATES): PricingBreakdown {
  const { service, pages, helpWithContent, seoOptimization, timeline } = params;
  
  // --- 1. WEBFLUIN STUDIO COST ---
  let webfluinBase = 0;
  let webfluinPageRate = 0;
  
  switch (service) {
    case 'design':
      webfluinBase = rates.webfluinDesignBase;
      webfluinPageRate = rates.webfluinDesignPageRate;
      break;
    case 'development':
      webfluinBase = rates.webfluinDevBase;
      webfluinPageRate = rates.webfluinDevPageRate;
      break;
    case 'both':
    default:
      webfluinBase = rates.webfluinBothBase;
      webfluinPageRate = rates.webfluinBothPageRate;
      break;
  }
  
  // Base Webfluin Core
  let webfluinCost = webfluinBase + (pages * webfluinPageRate);
  
  // Add-ons
  if (helpWithContent) {
    webfluinCost += rates.contentFlatRate;
  }
  if (seoOptimization) {
    webfluinCost += (pages * rates.seoPageRate);
  }
  
  // Timeline markup
  if (timeline === '7days') {
    webfluinCost += (pages * rates.timeline7dPrefixRate);
  } else if (timeline === '14days') {
    webfluinCost += (pages * rates.timeline14dPrefixRate);
  }
  
  // --- 2. FREELANCER COST ---
  // Typically freelancers charge ~1.43x Webfluin amounts, matching $2,150 at both/5-pages
  let freelancerBase = webfluinBase * 1.45;
  let freelancerPageRate = webfluinPageRate * 1.42;
  
  let freelancerCost = freelancerBase + (pages * freelancerPageRate);
  
  if (helpWithContent) {
    freelancerCost += rates.contentFlatRate * 1.3;
  }
  if (seoOptimization) {
    freelancerCost += (pages * rates.seoPageRate * 1.4);
  }
  if (timeline === '7days') {
    freelancerCost += (pages * rates.timeline7dPrefixRate * 1.25);
  } else if (timeline === '14days') {
    freelancerCost += (pages * rates.timeline14dPrefixRate * 1.3);
  }
  
  // --- 3. TYPICAL AGENCY COST ---
  // Typically agencies charge ~2.83x Webfluin amounts, matching $4,250 at both/5-pages
  let agencyBase = webfluinBase * 2.9;
  let agencyPageRate = webfluinPageRate * 2.8;
  
  let agencyCost = agencyBase + (pages * agencyPageRate);
  
  if (helpWithContent) {
    agencyCost += rates.contentFlatRate * 3.0;
  }
  if (seoOptimization) {
    agencyCost += (pages * rates.seoPageRate * 2.5);
  }
  if (timeline === '7days') {
    agencyCost += (pages * rates.timeline7dPrefixRate * 2.4);
  } else if (timeline === '14days') {
    agencyCost += (pages * rates.timeline14dPrefixRate * 2.5);
  }

  // To maintain high professional fidelity, round values cleanly
  // If the total cost is close to standard clean figures, round to near $50 or $10 multiples
  const roundCleanly = (val: number): number => {
    if (val < 100) return Math.round(val / 5) * 5;
    if (val < 500) return Math.round(val / 10) * 10;
    return Math.round(val / 50) * 50;
  };

  const finalWebfluin = roundCleanly(webfluinCost);
  const finalFreelancer = roundCleanly(freelancerCost);
  const finalAgency = roundCleanly(agencyCost);

  return {
    webfluinCost: finalWebfluin,
    freelancerCost: finalFreelancer,
    agencyCost: finalAgency,
    savingsVsFreelancer: Math.max(0, finalFreelancer - finalWebfluin),
    savingsVsAgency: Math.max(0, finalAgency - finalWebfluin),
  };
}

/**
 * Returns user-friendly labels.
 */
export function getServiceLabel(service: ServiceType): string {
  switch (service) {
    case 'design': return 'Design Only';
    case 'development': return 'Development Only';
    case 'both': return 'Design & Development';
    default: return 'Custom';
  }
}

export function getTimelineLabel(timeline: TimelineType): string {
  switch (timeline) {
    case '7days': return '7 Days (Express)';
    case '14days': return '14 Days (Fast)';
    case 'regular': return 'Regular (Standard)';
    default: return 'Standard';
  }
}

/**
 * Formats values to client locale currency standard.
 */
export function formatMoney(amount: number, symbol: string = '$'): string {
  return `${symbol}${amount.toLocaleString('en-US')}`;
}
