import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { ChartPoint } from '../data/mockData';

interface AppointmentsChartProps {
  data: ChartPoint[];
}

const AppointmentsChart: React.FC<AppointmentsChartProps> = ({ data }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6 }}
    className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#ADD8E6]/30 sm:p-6"
  >
    <div className="mb-4 flex items-center justify-between">
      <div>
        <h3 className="text-sm font-bold text-[#1a4a4a] sm:text-base">Activite hebdomadaire</h3>
        <p className="text-xs text-[#5a8a8a]">Rendez-vous et nouveaux patients</p>
      </div>
      <span className="rounded-full bg-[#98FF98]/30 px-3 py-1 text-[10px] font-semibold text-[#1a6a1a]">
        Cette semaine
      </span>
    </div>
    <div className="h-52 sm:h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="gradRdv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#98FF98" stopOpacity={0.5} />
              <stop offset="95%" stopColor="#98FF98" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradPat" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ADD8E6" stopOpacity={0.5} />
              <stop offset="95%" stopColor="#ADD8E6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E6E6FA" />
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#5a8a8a' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#5a8a8a' }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              borderRadius: '12px',
              border: '1px solid #ADD8E6',
              background: '#fff',
              fontSize: '12px',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '11px' }} />
          <Area
            type="monotone"
            dataKey="rendezVous"
            name="Rendez-vous"
            stroke="#66BB6A"
            strokeWidth={2}
            fill="url(#gradRdv)"
          />
          <Area
            type="monotone"
            dataKey="patients"
            name="Patients"
            stroke="#ADD8E6"
            strokeWidth={2}
            fill="url(#gradPat)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </motion.div>
);

export default AppointmentsChart;
