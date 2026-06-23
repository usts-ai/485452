import React from 'react';
import { motion } from 'framer-motion';
import { StatItem } from '../data/mockData';
import { navIconMap } from './Icons';

interface StatCardsProps {
  stats: StatItem[];
}

const StatCards: React.FC<StatCardsProps> = ({ stats }) => (
  <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
    {stats.map((stat, index) => {
      const Icon = navIconMap[stat.icon];
      return (
        <motion.div
          key={stat.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -6, scale: 1.02 }}
          className="group relative overflow-hidden rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#ADD8E6]/30 sm:p-5"
        >
          <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-gradient-to-br from-[#98FF98]/20 to-[#ADD8E6]/20 transition-transform group-hover:scale-150" />
          <div className="relative">
            <div className="mb-3 flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#E6E6FA] to-[#ADD8E6]/40 text-[#2d6a6a]">
                <Icon />
              </span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold sm:text-xs ${
                  stat.positive
                    ? 'bg-[#98FF98]/30 text-[#1a6a1a]'
                    : 'bg-[#e2725b]/20 text-[#a04030]'
                }`}
              >
                {stat.change}
              </span>
            </div>
            <motion.p
              className="text-xl font-bold text-[#1a4a4a] sm:text-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.1 + 0.3 }}
            >
              {stat.value}
            </motion.p>
            <p className="mt-1 text-[11px] text-[#5a8a8a] sm:text-xs">{stat.label}</p>
          </div>
        </motion.div>
      );
    })}
  </div>
);

export default StatCards;
