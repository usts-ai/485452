import React from 'react';
import { motion } from 'framer-motion';
import { Appointment } from '../data/mockData';

interface UpcomingAppointmentsProps {
  appointments: Appointment[];
}

const statusLabels: Record<Appointment['status'], string> = {
  confirme: 'Confirme',
  en_attente: 'En attente',
  termine: 'Termine',
};

const statusColors: Record<Appointment['status'], string> = {
  confirme: 'bg-[#98FF98]/40 text-[#1a6a1a]',
  en_attente: 'bg-[#FFD700]/30 text-[#8a6a00]',
  termine: 'bg-[#ADD8E6]/40 text-[#2d6a6a]',
};

const UpcomingAppointments: React.FC<UpcomingAppointmentsProps> = ({ appointments }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5 }}
    className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#ADD8E6]/30 sm:p-6"
  >
    <div className="mb-4 flex items-center justify-between">
      <h3 className="text-sm font-bold text-[#1a4a4a] sm:text-base">Prochains rendez-vous</h3>
      <span className="text-xs text-[#5a8a8a]">Aujourd hui</span>
    </div>
    <div className="space-y-3">
      {appointments.map((apt, index) => (
        <motion.div
          key={apt.id}
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.08 }}
          whileHover={{ x: 4, backgroundColor: '#F5F5F5' }}
          className="flex items-center gap-3 rounded-xl p-2 transition-colors sm:gap-4 sm:p-3"
        >
          <div className="relative">
            <img src={apt.avatar} alt={apt.patient} className="h-10 w-10 rounded-xl object-cover sm:h-11 sm:w-11" />
            <span className="absolute -bottom-1 -right-1 rounded-md bg-[#1a4a4a] px-1.5 py-0.5 text-[9px] font-bold text-[#98FF98]">
              {apt.time}
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[#1a4a4a]">{apt.patient}</p>
            <p className="text-xs text-[#5a8a8a]">{apt.type}</p>
          </div>
          <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${statusColors[apt.status]}`}>
            {statusLabels[apt.status]}
          </span>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export default UpcomingAppointments;
