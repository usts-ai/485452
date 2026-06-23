import React from 'react';
import { motion } from 'framer-motion';
import { adminUsers } from '../data/mockData';
import { IconShield } from './Icons';

const AdminSection: React.FC = () => (
  <div className="space-y-6">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl bg-gradient-to-br from-[#1a4a4a] to-[#2d6a6a] p-6 text-white sm:p-8"
    >
      <h2 className="text-xl font-bold sm:text-2xl">Administration</h2>
      <p className="mt-1 text-sm text-[#ADD8E6]/80">
        Gestion des utilisateurs, configurations et rapports d activite
      </p>
    </motion.div>

    <div className="grid gap-4 sm:grid-cols-3">
      {[
        { label: 'Utilisateurs actifs', value: '12', color: 'from-[#98FF98]/30 to-[#ADD8E6]/20' },
        { label: 'Rapports generes', value: '48', color: 'from-[#E6E6FA] to-[#ADD8E6]/30' },
        { label: 'Mises a jour', value: '1', color: 'from-[#FFD700]/20 to-[#98FF98]/20' },
      ].map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ y: -4 }}
          className={`rounded-2xl bg-gradient-to-br ${card.color} p-5 ring-1 ring-[#ADD8E6]/30`}
        >
          <p className="text-2xl font-bold text-[#1a4a4a]">{card.value}</p>
          <p className="mt-1 text-xs text-[#5a8a8a]">{card.label}</p>
        </motion.div>
      ))}
    </div>

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#ADD8E6]/30 sm:p-6"
    >
      <h3 className="mb-4 font-bold text-[#1a4a4a]">Equipe du cabinet</h3>
      <div className="space-y-3">
        {adminUsers.map((user, index) => (
          <motion.div
            key={user.id}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ x: 4 }}
            className="flex items-center justify-between rounded-xl border border-[#E6E6FA] p-3 sm:p-4"
          >
            <div className="flex items-center gap-3">
              <img src={user.avatar} alt={user.name} className="h-10 w-10 rounded-xl object-cover" />
              <div>
                <p className="text-sm font-semibold text-[#1a4a4a]">{user.name}</p>
                <p className="text-xs text-[#5a8a8a]">{user.role}</p>
              </div>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-[10px] font-semibold ${
                user.status === 'En ligne'
                  ? 'bg-[#98FF98]/40 text-[#1a6a1a]'
                  : 'bg-[#F5F5F5] text-[#5a8a8a]'
              }`}
            >
              {user.status}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="grid gap-4 sm:grid-cols-2"
    >
      <div className="rounded-2xl bg-white p-5 ring-1 ring-[#ADD8E6]/30">
        <div className="mb-3 flex items-center gap-2">
          <IconShield className="w-5 h-5 text-[#2d6a6a]" />
          <h4 className="font-semibold text-[#1a4a4a]">Securite RGPD</h4>
        </div>
        <p className="text-xs leading-relaxed text-[#5a8a8a]">
          Chiffrement AES-256, journalisation des acces et consentement patient integre.
        </p>
      </div>
      <div className="rounded-2xl bg-white p-5 ring-1 ring-[#ADD8E6]/30">
        <h4 className="mb-3 font-semibold text-[#1a4a4a]">Configuration systeme</h4>
        <div className="space-y-2">
          {['Notifications SMS', 'Facturation en ligne', 'Sauvegarde cloud'].map((cfg) => (
            <div key={cfg} className="flex items-center justify-between">
              <span className="text-xs text-[#5a8a8a]">{cfg}</span>
              <div className="h-5 w-9 rounded-full bg-[#98FF98]/50 p-0.5">
                <div className="h-4 w-4 rounded-full bg-[#1a6a1a] shadow" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  </div>
);

export default AdminSection;
