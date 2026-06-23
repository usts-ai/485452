import React from 'react';
import { motion } from 'framer-motion';
import { SectionId, navItems } from '../data/mockData';
import { navIconMap, IconShield } from './Icons';

interface DashboardSidebarProps {
  activeSection: SectionId;
  onSectionChange: (id: SectionId) => void;
  mobileOpen: boolean;
  onClose: () => void;
}

const DashboardSidebar: React.FC<DashboardSidebarProps> = ({
  activeSection,
  onSectionChange,
  mobileOpen,
  onClose,
}) => {
  const handleClick = (id: SectionId) => {
    onSectionChange(id);
    onClose();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="mb-6 hidden lg:block">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-2xl bg-gradient-to-br from-[#E6E6FA] to-[#ADD8E6]/40 p-4"
        >
          <div className="mb-2 flex items-center gap-2">
            <IconShield className="w-4 h-4 text-[#2d6a6a]" />
            <span className="text-xs font-semibold text-[#1a4a4a]">Conforme RGPD</span>
          </div>
          <p className="text-[11px] leading-relaxed text-[#5a8a8a]">
            Donnees patients chiffrees et sauvegardees quotidiennement.
          </p>
        </motion.div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item, index) => {
          const Icon = navIconMap[item.icon];
          const isActive = activeSection === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.06 }}
              onClick={() => handleClick(item.id)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              className={`group relative flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-[#98FF98]/40 to-[#ADD8E6]/30 text-[#1a4a4a] shadow-sm'
                  : 'text-[#5a8a8a] hover:bg-[#E6E6FA]/50 hover:text-[#2d6a6a]'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-r-full bg-[#98FF98]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                  isActive ? 'bg-[#98FF98]/50 text-[#1a4a4a]' : 'bg-[#F5F5F5] group-hover:bg-[#ADD8E6]/30'
                }`}
              >
                <Icon />
              </span>
              {item.label}
            </motion.button>
          );
        })}
      </nav>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6 rounded-2xl overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1606811841689-23e4e86057d1?w=400&h=200&fit=crop"
          alt="Cabinet dentaire"
          className="h-24 w-full object-cover"
        />
        <div className="bg-[#1a4a4a] px-4 py-3">
          <p className="text-xs font-semibold text-[#98FF98]">Version 3.2.1</p>
          <p className="text-[10px] text-[#ADD8E6]/80">Mise a jour disponible</p>
        </div>
      </motion.div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r border-[#ADD8E6]/30 bg-white/60 p-5 backdrop-blur-sm lg:block">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-40 bg-[#1a4a4a]/40 backdrop-blur-sm lg:hidden"
        />
      )}

      <motion.aside
        initial={false}
        animate={{ x: mobileOpen ? 0 : -280 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed left-0 top-0 z-50 h-full w-64 border-r border-[#ADD8E6]/30 bg-white p-5 shadow-2xl lg:hidden"
      >
        <div className="mb-4 flex items-center justify-between lg:hidden">
          <span className="text-sm font-bold text-[#1a4a4a]">Navigation</span>
        </div>
        {sidebarContent}
      </motion.aside>
    </>
  );
};

export default DashboardSidebar;
