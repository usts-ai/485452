import React from 'react';
import { motion } from 'framer-motion';
import { StockItem } from '../data/mockData';

interface StockPanelProps {
  items: StockItem[];
}

const StockPanel: React.FC<StockPanelProps> = ({ items }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#ADD8E6]/30 sm:p-6"
  >
    <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h3 className="text-sm font-bold text-[#1a4a4a] sm:text-base">Gestion des stocks</h3>
        <p className="text-xs text-[#5a8a8a]">Materiaux et equipements dentaires</p>
      </div>
      <div className="flex gap-2">
        <span className="rounded-full bg-[#98FF98]/30 px-3 py-1 text-[10px] font-semibold text-[#1a6a1a]">
          {items.filter((i) => i.quantity >= i.min).length} OK
        </span>
        <span className="rounded-full bg-[#e2725b]/20 px-3 py-1 text-[10px] font-semibold text-[#a04030]">
          {items.filter((i) => i.quantity < i.min).length} Alertes
        </span>
      </div>
    </div>

    <div className="overflow-x-auto">
      <table className="w-full min-w-[500px] text-left text-sm">
        <thead>
          <tr className="border-b border-[#E6E6FA] text-xs text-[#5a8a8a]">
            <th className="pb-3 pr-4 font-medium">Article</th>
            <th className="pb-3 pr-4 font-medium">Categorie</th>
            <th className="pb-3 pr-4 font-medium">Quantite</th>
            <th className="pb-3 font-medium">Niveau</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => {
            const pct = Math.min((item.quantity / item.min) * 100, 100);
            const isLow = item.quantity < item.min;
            return (
              <motion.tr
                key={item.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ backgroundColor: '#F5F5F5' }}
                className="border-b border-[#F5F5F5]"
              >
                <td className="py-3 pr-4">
                  <p className="font-medium text-[#1a4a4a]">{item.name}</p>
                  <p className="text-[10px] text-[#5a8a8a]">{item.unit}</p>
                </td>
                <td className="py-3 pr-4 text-xs text-[#5a8a8a]">{item.category}</td>
                <td className="py-3 pr-4">
                  <span className={`font-semibold ${isLow ? 'text-[#e2725b]' : 'text-[#1a6a1a]'}`}>
                    {item.quantity}
                  </span>
                  <span className="text-xs text-[#5a8a8a]"> / {item.min} min</span>
                </td>
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-20 overflow-hidden rounded-full bg-[#E6E6FA] sm:w-28">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, delay: index * 0.08 }}
                        className={`h-full rounded-full ${isLow ? 'bg-[#e2725b]' : 'bg-[#98FF98]'}`}
                      />
                    </div>
                    {isLow && (
                      <span className="text-[10px] font-semibold text-[#e2725b]">Alerte</span>
                    )}
                  </div>
                </td>
              </motion.tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </motion.div>
);

export default StockPanel;
