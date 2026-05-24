/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ServiceType = 'design' | 'development' | 'both';
export type TimelineType = '7days' | '14days' | 'regular';

export interface EstimateParams {
  service: ServiceType;
  pages: number;
  helpWithContent: boolean;
  seoOptimization: boolean;
  timeline: TimelineType;
}

export interface PricingBreakdown {
  webfluinCost: number;
  freelancerCost: number;
  agencyCost: number;
  savingsVsFreelancer: number;
  savingsVsAgency: number;
}

export interface ProjectEstimate {
  id: string;
  name: string;
  clientName?: string;
  clientEmail?: string;
  service: ServiceType;
  pages: number;
  helpWithContent: boolean;
  seoOptimization: boolean;
  timeline: TimelineType;
  createdAt: string;
  webfluinCost: number;
  freelancerCost: number;
  agencyCost: number;
  status: 'Draft' | 'Inquiry Sent' | 'In Review' | 'Booked' | 'Completed';
  notes?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export interface BaseRates {
  currency: string;
  currencySymbol: string;
  
  // Webfluin Rates
  webfluinDesignBase: number;
  webfluinDesignPageRate: number;
  webfluinDevBase: number;
  webfluinDevPageRate: number;
  webfluinBothBase: number;
  webfluinBothPageRate: number;
  
  // Addons & Timelines
  contentFlatRate: number;
  seoPageRate: number;
  timeline7dPrefixRate: number; // rate per page or percentage
  timeline14dPrefixRate: number;
}
