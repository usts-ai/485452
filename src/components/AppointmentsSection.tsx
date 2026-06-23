import React from 'react';
import { motion } from 'framer-motion';
import { upcomingAppointments } from '../data/mockData';

const hours = ['08:00', '09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];

const AppointmentsSection: React.FC = () => (
  <div className="space-y-6">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl bg-gradient-to-br from-[#E6E6FA] via-white to-[#ADD8E6]/20 p-6 sm:p-8"
    >
      <h2 className="text-xl font-bold text-[#1a4a4a] sm:text-2xl">Calendrier des rendez-vous</h2>
      <p className="mt-1 text-sm text-[#5a8a8a]">
        Planification intelligente avec notifications automatiques par SMS
      </p>
    </motion.div>

    <div className="grid gap-4 lg:grid-cols-3">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#ADD8E6]/30 lg:col-span-2"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-bold text-[#1a4a4a]">Mardi 23 juin 2026</h3>
          <div className="flex gap-1">
            {['<', '>'].map((arrow) => (
              <motion.button
                key={arrow}
                type="button"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5F5F5] text-[#2d6a6a]"
              >
                {arrow}
              </motion.button>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          {hours.map((hour, index) => {
            const apt = upcomingAppointments.find((a) => a.time.startsWith(hour.slice(0, 2)));
            return (
              <motion.div
                key={hour}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.04 }}
                className={`flex items-center gap-3 rounded-xl p-2 sm:gap-4 sm:p-3 ${
                  apt ? 'bg-gradient-to-r from-[#98FF98]/20 to-transparent' : 'hover:bg-[#F5F5F5]'
                }`}
              >
                <span className="w-12 shrink-0 text-xs font-semibold text-[#5a8a8a]">{hour}</span>
                {apt ? (
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="flex flex-1 items-center gap-3 rounded-xl bg-white p-2 shadow-sm ring-1 ring-[#ADD8E6]/20 sm:p-3"
                  >
                    <img src={apt.avatar} alt={apt.patient} className="h-8 w-8 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#1a4a4a]">{apt.patient}</p>
                      <p className="text-xs text-[#5a8a8a]">{apt.type}</p>
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex-1 border-l-2 border-dashed border-[#E6E6FA] pl-4 text-xs text-[#ADD8E6]">
                    Creneau disponible
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="rounded-2xl bg-[#1a4a4a] p-5 text-white sm:p-6"
      >
        <h3 className="mb-4 font-bold text-[#98FF98]">Statistiques du jour</h3>
        {[
          { label: 'Rendez-vous planifies', value: '24' },
          { label: 'Confirmes', value: '21' },
          { label: 'En attente', value: '3' },
          { label: 'Taux de presence', value: '94%' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="mb-3 flex items-center justify-between border-b border-[#ADD8E6]/20 pb-3 last:mb-0 last:border-0 last:pb-0"
          >
            <span className="text-xs text-[#ADD8E6]/80">{stat.label}</span>
            <span className="text-lg font-bold">{stat.value}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </div>
);

export default AppointmentsSection;
