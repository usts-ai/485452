import React from 'react';
import { motion } from 'framer-motion';
import { Patient } from '../data/mockData';

interface PatientsPanelProps {
  patients: Patient[];
  full?: boolean;
}

const PatientsPanel: React.FC<PatientsPanelProps> = ({ patients, full = false }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#ADD8E6]/30 sm:p-6"
  >
    <div className="mb-4 flex items-center justify-between">
      <div>
        <h3 className="text-sm font-bold text-[#1a4a4a] sm:text-base">
          {full ? 'Dossiers patients' : 'Patients recents'}
        </h3>
        <p className="text-xs text-[#5a8a8a]">Historique et suivi des traitements</p>
      </div>
      {full && (
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          className="rounded-xl bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] px-4 py-2 text-xs font-semibold text-[#1a4a4a]"
        >
          Nouveau patient
        </motion.button>
      )}
    </div>
    <div className={`space-y-3 ${full ? '' : ''}`}>
      {patients.map((patient, index) => (
        <motion.div
          key={patient.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.06 }}
          whileHover={{ scale: 1.01 }}
          className="flex flex-col gap-3 rounded-xl border border-[#E6E6FA] p-3 transition-shadow hover:shadow-md sm:flex-row sm:items-center sm:gap-4 sm:p-4"
        >
          <img
            src={patient.avatar}
            alt={patient.name}
            className="h-12 w-12 shrink-0 rounded-xl object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-[#1a4a4a]">{patient.name}</p>
            <p className="text-xs text-[#5a8a8a]">Derniere visite : {patient.lastVisit}</p>
          </div>
          <div className="sm:text-right">
            <p className="text-xs font-medium text-[#2d6a6a]">{patient.treatment}</p>
            <span className="mt-1 inline-block rounded-full bg-[#E6E6FA] px-2 py-0.5 text-[10px] text-[#5a8a8a]">
              {patient.status}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export default PatientsPanel;
