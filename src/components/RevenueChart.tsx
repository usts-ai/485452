import React from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { RevenuePoint } from '../data/mockData';

interface RevenueChartProps {
  data: RevenuePoint[];
}

const RevenueChart: React.FC<RevenueChartProps> = ({ data }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6, delay: 0.1 }}
    className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#ADD8E6]/30 sm:p-6"
  >
    <div className="mb-4">
      <h3 className="text-sm font-bold text-[#1a4a4a] sm:text-base">Chiffre d affaires</h3>
      <p className="text-xs text-[#5a8a8a]">Evolution mensuelle en MAD</p>
    </div>
    <div className="h-52 sm:h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E6E6FA" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#5a8a8a' }} axisLine={false} tickLine={false} />
          <YAxis
            tick={{ fontSize: 10, fill: '#5a8a8a' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip
            formatter={(value) => [
              `${Number(value ?? 0).toLocaleString('fr-FR')} MAD`,
              'Montant',
            ]}
            contentStyle={{
              borderRadius: '12px',
              border: '1px solid #ADD8E6',
              background: '#fff',
              fontSize: '12px',
            }}
          />
          <Bar
            dataKey="montant"
            fill="#ADD8E6"
            radius={[8, 8, 0, 0]}
            animationDuration={1200}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </motion.div>
);

export default RevenueChart;
