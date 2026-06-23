import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import DashboardHeader from '../components/DashboardHeader';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardFooter from '../components/DashboardFooter';
import HeroSection from '../components/HeroSection';
import StatCards from '../components/StatCards';
import AppointmentsChart from '../components/AppointmentsChart';
import RevenueChart from '../components/RevenueChart';
import UpcomingAppointments from '../components/UpcomingAppointments';
import PatientsPanel from '../components/PatientsPanel';
import StockPanel from '../components/StockPanel';
import AppointmentsSection from '../components/AppointmentsSection';
import AdminSection from '../components/AdminSection';
import {
  SectionId,
  stats,
  weeklyData,
  revenueData,
  upcomingAppointments,
  patients,
  stockItems,
} from '../data/mockData';

const sectionTitles: Record<SectionId, string> = {
  overview: 'Vue generale',
  appointments: 'Rendez-vous',
  patients: 'Patients',
  stocks: 'Stocks',
  admin: 'Administration',
};

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
};

const DashboardPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-6">
            <HeroSection />
            <StatCards stats={stats} />
            <div className="grid gap-4 lg:grid-cols-5">
              <div className="lg:col-span-3">
                <AppointmentsChart data={weeklyData} />
              </div>
              <div className="lg:col-span-2">
                <UpcomingAppointments appointments={upcomingAppointments} />
              </div>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <RevenueChart data={revenueData} />
              <PatientsPanel patients={patients.slice(0, 3)} />
            </div>
            <StockPanel items={stockItems.slice(0, 4)} />
          </div>
        );
      case 'appointments':
        return <AppointmentsSection />;
      case 'patients':
        return <PatientsPanel patients={patients} full />;
      case 'stocks':
        return <StockPanel items={stockItems} />;
      case 'admin':
        return <AdminSection />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#98FF98]/10 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#ADD8E6]/15 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E6E6FA]/20 blur-3xl" />
      </div>

      <div className="relative">
        <DashboardHeader
          onMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
          menuOpen={mobileMenuOpen}
        />

        <div className="flex">
          <DashboardSidebar
            activeSection={activeSection}
            onSectionChange={setActiveSection}
            mobileOpen={mobileMenuOpen}
            onClose={() => setMobileMenuOpen(false)}
          />

          <main className="min-w-0 flex-1">
            <div className="px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-5 flex items-center gap-3 sm:mb-6"
              >
                <div className="h-1 w-8 rounded-full bg-gradient-to-r from-[#98FF98] to-[#ADD8E6]" />
                <h2 className="text-lg font-bold text-[#1a4a4a] sm:text-xl">
                  {sectionTitles[activeSection]}
                </h2>
              </motion.div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSection}
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  {renderContent()}
                </motion.div>
              </AnimatePresence>
            </div>

            <DashboardFooter />
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
