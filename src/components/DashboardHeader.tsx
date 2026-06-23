import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IconBell, IconMenu, IconClose } from './Icons';

interface DashboardHeaderProps {
  onMenuToggle: () => void;
  menuOpen: boolean;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ onMenuToggle, menuOpen }) => {
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-[#ADD8E6]/40 bg-[#F5F5F5]/80 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuToggle}
            className="rounded-xl p-2 text-[#2d6a6a] transition-colors hover:bg-[#ADD8E6]/30 lg:hidden"
            aria-label="Menu"
          >
            {menuOpen ? <IconClose /> : <IconMenu />}
          </button>
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] shadow-lg shadow-[#ADD8E6]/30">
              <span className="text-sm font-bold text-[#1a4a4a]">D</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-base font-bold tracking-tight text-[#1a4a4a]">Dentapro</p>
              <p className="text-xs text-[#5a8a8a]">Cabinet Agadir</p>
            </div>
          </motion.div>
        </div>

        <div className="hidden items-center gap-1 md:flex">
          {['Vue generale', 'Rapports', 'Parametres'].map((item) => (
            <motion.button
              key={item}
              type="button"
              whileHover={{ y: -2 }}
              className="relative rounded-lg px-4 py-2 text-sm font-medium text-[#2d6a6a] transition-colors hover:text-[#1a4a4a]"
            >
              {item}
              <motion.span
                className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-[#98FF98]"
                whileHover={{ width: '60%' }}
                transition={{ duration: 0.2 }}
              />
            </motion.button>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative">
            <motion.button
              type="button"
              onClick={() => setNotifOpen(!notifOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative rounded-xl p-2.5 text-[#2d6a6a] transition-colors hover:bg-[#E6E6FA]/60"
              aria-label="Notifications"
            >
              <IconBell />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#e2725b] ring-2 ring-[#F5F5F5]" />
            </motion.button>
            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-72 rounded-2xl border border-[#ADD8E6]/50 bg-white p-4 shadow-xl shadow-[#ADD8E6]/20"
                >
                  <p className="mb-3 text-sm font-semibold text-[#1a4a4a]">Notifications</p>
                  {[
                    'Rappel SMS envoye a 3 patients',
                    'Stock composite en alerte',
                    'Nouveau rendez-vous en ligne',
                  ].map((msg, i) => (
                    <motion.div
                      key={msg}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="mb-2 rounded-lg bg-[#F5F5F5] px-3 py-2 text-xs text-[#2d6a6a]"
                    >
                      {msg}
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="flex items-center gap-2 rounded-xl bg-white px-2 py-1.5 shadow-sm ring-1 ring-[#ADD8E6]/30 sm:px-3"
          >
            <img
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=80&h=80&fit=crop"
              alt="Dr. Hassan Alaoui"
              className="h-8 w-8 rounded-lg object-cover"
            />
            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-[#1a4a4a]">Dr. Hassan Alaoui</p>
              <p className="text-[10px] text-[#5a8a8a]">Administrateur</p>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default DashboardHeader;
