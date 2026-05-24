/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import CalculatorTab from './components/CalculatorTab';
import DashboardTab from './components/DashboardTab';
import ProjectsTab from './components/ProjectsTab';
import ContactTab from './components/ContactTab';
import SettingsModal from './components/SettingsModal';
import { EstimateParams, ProjectEstimate, BaseRates, NotificationItem } from './types';
import { DEFAULT_BASE_RATES, calculateCosts } from './utils/pricing';

const LOCAL_ESTIMATES_KEY = 'cost_planner_estimates';
const LOCAL_RATES_KEY = 'cost_planner_rates';

// Default Params match the image: 5 pages, Both services, regular standard timeline.
const DEFAULT_PARAMS: EstimateParams = {
  service: 'both',
  pages: 5,
  helpWithContent: false,
  seoOptimization: false,
  timeline: 'regular',
};

const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Workspace Initialized',
    message: 'Welcome to the Cost Planner. Preloaded standard pricing rules have been injected successfully.',
    time: 'Just now',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'Customize Your Profile',
    message: 'Open configuration settings in the header to modify default design base fees & SEO premiums.',
    time: '2 mins ago',
    read: false,
  }
];

const PREPOPULATED_MOCK_ESTIMATES = (rates: BaseRates = DEFAULT_BASE_RATES): ProjectEstimate[] => {
  const calculations = [
    { name: 'SaaS Analytics Dashboard', service: 'both' as const, pages: 6, helpWithContent: true, seoOptimization: true, timeline: 'regular' as const, status: 'In Review' as const, date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) },
    { name: 'E-Commerce Branding Hub', service: 'design' as const, pages: 4, helpWithContent: false, seoOptimization: false, timeline: '14days' as const, status: 'Completed' as const, date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
    { name: 'Corporate Marketing Brochure', service: 'development' as const, pages: 3, helpWithContent: false, seoOptimization: true, timeline: 'regular' as const, status: 'Booked' as const, date: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000) }
  ];

  return calculations.map((calc, i) => {
    const params: EstimateParams = {
      service: calc.service,
      pages: calc.pages,
      helpWithContent: calc.helpWithContent,
      seoOptimization: calc.seoOptimization,
      timeline: calc.timeline
    };
    const costs = calculateCosts(params, rates);
    return {
      id: `mock-est-${i}`,
      name: calc.name,
      service: calc.service,
      pages: calc.pages,
      helpWithContent: calc.helpWithContent,
      seoOptimization: calc.seoOptimization,
      timeline: calc.timeline,
      createdAt: calc.date.toISOString(),
      webfluinCost: costs.webfluinCost,
      freelancerCost: costs.freelancerCost,
      agencyCost: costs.agencyCost,
      status: calc.status
    };
  });
};

export default function App() {
  const [activeTab, setActiveTab] = React.useState<string>('calculator');
  const [params, setParams] = React.useState<EstimateParams>(DEFAULT_PARAMS);
  const [baseRates, setBaseRates] = React.useState<BaseRates>(DEFAULT_BASE_RATES);
  const [savedEstimates, setSavedEstimates] = React.useState<ProjectEstimate[]>([]);
  const [notifications, setNotifications] = React.useState<NotificationItem[]>([]);
  const [selectedInquiryEstimate, setSelectedInquiryEstimate] = React.useState<ProjectEstimate | null>(null);
  const [settingsOpen, setSettingsOpen] = React.useState(false);

  // 1. Load initial states on mount
  React.useEffect(() => {
    // Load rates
    const savedRates = localStorage.getItem(LOCAL_RATES_KEY);
    let activeRates = DEFAULT_BASE_RATES;
    if (savedRates) {
      try {
        const parsed = JSON.parse(savedRates);
        setBaseRates(parsed);
        activeRates = parsed;
      } catch (e) {
        console.error('Failed restoring localStorage rates.', e);
      }
    }

    // Load estimates
    const savedEstimatesData = localStorage.getItem(LOCAL_ESTIMATES_KEY);
    if (savedEstimatesData) {
      try {
        setSavedEstimates(JSON.parse(savedEstimatesData));
      } catch (e) {
        console.error('Failed restoring estimates.', e);
      }
    } else {
      // Pre-populate so dashboard states are gorgeous immediately!
      const mocks = PREPOPULATED_MOCK_ESTIMATES(activeRates);
      setSavedEstimates(mocks);
      localStorage.setItem(LOCAL_ESTIMATES_KEY, JSON.stringify(mocks));
    }

    // Notifications
    setNotifications(DEFAULT_NOTIFICATIONS);
  }, []);

  // 2. Persist Rates changes
  const handleUpdateRates = (newRates: BaseRates) => {
    setBaseRates(newRates);
    localStorage.setItem(LOCAL_RATES_KEY, JSON.stringify(newRates));
    
    // Push alert note
    setNotifications(prev => [
      {
        id: `notif-rate-${Date.now()}`,
        title: 'Rules Recomputed',
        message: 'System base multipliers have been updated successfully.',
        time: 'Just now',
        read: false,
      },
      ...prev
    ]);
  };

  // 3. Reset Calculator to defaults
  const handleResetCalculator = () => {
    setParams(DEFAULT_PARAMS);
    setSelectedInquiryEstimate(null);
  };

  // 4. Save Estimate to Workspace
  const handleSaveEstimate = (name: string) => {
    const costs = calculateCosts(params, baseRates);
    const newEstimate: ProjectEstimate = {
      id: `est-${Date.now()}`,
      name,
      service: params.service,
      pages: params.pages,
      helpWithContent: params.helpWithContent,
      seoOptimization: params.seoOptimization,
      timeline: params.timeline,
      createdAt: new Date().toISOString(),
      webfluinCost: costs.webfluinCost,
      freelancerCost: costs.freelancerCost,
      agencyCost: costs.agencyCost,
      status: 'Draft',
    };

    const updated = [newEstimate, ...savedEstimates];
    setSavedEstimates(updated);
    localStorage.setItem(LOCAL_ESTIMATES_KEY, JSON.stringify(updated));

    // Notify user
    setNotifications(prev => [
      {
        id: `notif-save-${Date.now()}`,
        title: 'Project Snapshot Saved',
        message: `Saved configuration "${name}" with rate ${baseRates.currencySymbol}${costs.webfluinCost.toLocaleString()}`,
        time: 'Just now',
        read: false,
      },
      ...prev
    ]);
  };

  // 5. Delete an Estimate
  const handleDeleteEstimate = (id: string) => {
    const updated = savedEstimates.filter(e => e.id !== id);
    setSavedEstimates(updated);
    localStorage.setItem(LOCAL_ESTIMATES_KEY, JSON.stringify(updated));

    if (selectedInquiryEstimate?.id === id) {
      setSelectedInquiryEstimate(null);
    }
  };

  // 6. Update Project Estimate Pipeline Status phase
  const handleUpdateStatus = (id: string, status: ProjectEstimate['status']) => {
    const updated = savedEstimates.map(e => e.id === id ? { ...e, status } : e);
    setSavedEstimates(updated);
    localStorage.setItem(LOCAL_ESTIMATES_KEY, JSON.stringify(updated));

    setNotifications(prev => [
      {
        id: `notif-status-${Date.now()}`,
        title: 'Status Phase Advanced',
        message: `Project estimate status advanced to phase "${status}".`,
        time: 'Just now',
        read: false,
      },
      ...prev
    ]);
  };

  // 7. Load Estimate Snapshot into key Calculator state
  const handleLoadEstimate = (id: string) => {
    const found = savedEstimates.find(e => e.id === id);
    if (found) {
      setParams({
        service: found.service,
        pages: found.pages,
        helpWithContent: found.helpWithContent,
        seoOptimization: found.seoOptimization,
        timeline: found.timeline,
      });
      setSelectedInquiryEstimate(found);
      setActiveTab('calculator');
    }
  };

  // 8. Forward Estimate directly to proposal inquiry intake
  const handleInquireProject = (est: ProjectEstimate) => {
    setSelectedInquiryEstimate(est);
    setActiveTab('contact');
  };

  // 9. Process Contact Inquiry submit
  const handleSubmitInquiry = (clientData: { name: string; email: string; company?: string; notes?: string }) => {
    const activePricing = calculateCosts(
      selectedInquiryEstimate ? {
        service: selectedInquiryEstimate.service,
        pages: selectedInquiryEstimate.pages,
        helpWithContent: selectedInquiryEstimate.helpWithContent,
        seoOptimization: selectedInquiryEstimate.seoOptimization,
        timeline: selectedInquiryEstimate.timeline,
      } : params,
      baseRates
    );

    // Save as dynamic Inquiry project inside system
    const inqName = selectedInquiryEstimate?.name || `${clientData.name}'s Custom Build`;
    const newInquiryProject: ProjectEstimate = {
      id: `inquiry-${Date.now()}`,
      name: inqName,
      clientName: clientData.name,
      clientEmail: clientData.email,
      service: selectedInquiryEstimate?.service || params.service,
      pages: selectedInquiryEstimate?.pages || params.pages,
      helpWithContent: selectedInquiryEstimate?.helpWithContent || params.helpWithContent,
      seoOptimization: selectedInquiryEstimate?.seoOptimization || params.seoOptimization,
      timeline: selectedInquiryEstimate?.timeline || params.timeline,
      createdAt: new Date().toISOString(),
      webfluinCost: activePricing.webfluinCost,
      freelancerCost: activePricing.freelancerCost,
      agencyCost: activePricing.agencyCost,
      status: 'Inquiry Sent',
      notes: clientData.notes,
    };

    const updated = [newInquiryProject, ...savedEstimates];
    setSavedEstimates(updated);
    localStorage.setItem(LOCAL_ESTIMATES_KEY, JSON.stringify(updated));

    // Save notification
    setNotifications(prev => [
      {
        id: `notif-inquiry-${Date.now()}`,
        title: 'Priority Proposal Registered',
        message: `Registered project inquiry from ${clientData.name} (${clientData.email}). Schedule kickoff.`,
        time: 'Just now',
        read: false,
      },
      ...prev
    ]);
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] font-sans text-[#e5e2e1] antialiased select-none" id="app-viewport-root">
      
      {/* 40-character max title navigation & notification header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onResetCalculator={handleResetCalculator}
        onOpenSettings={() => setSettingsOpen(true)}
        notifications={notifications}
        setNotifications={setNotifications}
      />

      {/* PRIMARY VIEWS CONTAINER */}
      <main className="mx-auto max-w-7xl px-4 md:px-12 py-10">
        <AnimatePresence mode="wait">
          
          {/* CALCULATOR TAB */}
          {activeTab === 'calculator' && (
            <motion.div
              key="calculator_tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <CalculatorTab
                params={params}
                setParams={setParams}
                baseRates={baseRates}
                onSaveEstimate={handleSaveEstimate}
                onStartProject={() => {
                  setSelectedInquiryEstimate(null); // use current live parameters
                  setActiveTab('contact');
                }}
              />
            </motion.div>
          )}

          {/* DASHBOARD TAB */}
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard_tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <DashboardTab
                savedEstimates={savedEstimates}
                onDeleteEstimate={handleDeleteEstimate}
                onLoadEstimate={handleLoadEstimate}
                baseRates={baseRates}
                setActiveTab={setActiveTab}
              />
            </motion.div>
          )}

          {/* PROJECTS TAB */}
          {activeTab === 'projects' && (
            <motion.div
              key="projects_tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectsTab
                savedEstimates={savedEstimates}
                onDeleteEstimate={handleDeleteEstimate}
                onLoadEstimate={handleLoadEstimate}
                onUpdateStatus={handleUpdateStatus}
                onInquireProject={handleInquireProject}
                baseRates={baseRates}
              />
            </motion.div>
          )}

          {/* CONTACT TAB -- SUBMIT ESTIMATE SUMMARY TO CLIENT SPRINT */}
          {activeTab === 'contact' && (
            <motion.div
              key="contact_tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <ContactTab
                params={params}
                baseRates={baseRates}
                onSubmitInquiry={handleSubmitInquiry}
                selectedInquiryEstimate={selectedInquiryEstimate}
                onClearSelectedInquiry={() => setSelectedInquiryEstimate(null)}
                setActiveTab={setActiveTab}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* SETTINGS DRAWER MODAL OVERLAY */}
      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        baseRates={baseRates}
        setBaseRates={handleUpdateRates}
      />

    </div>
  );
}

