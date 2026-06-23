import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HERO_IMAGE, CABINET_IMAGE } from '../data/mockData';

const HeroSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative mb-6 overflow-hidden rounded-2xl sm:mb-8"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Cabinet dentaire moderne"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a4a4a]/90 via-[#1a4a4a]/70 to-[#ADD8E6]/40" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative flex min-h-[220px] flex-col justify-between p-5 sm:min-h-[280px] sm:p-8 lg:min-h-[320px] lg:flex-row lg:items-end">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="mb-3 inline-block rounded-full bg-[#98FF98]/30 px-3 py-1 text-[10px] font-semibold text-[#98FF98] backdrop-blur-sm sm:text-xs">
              Logiciel de gestion Dentapro
            </span>
            <h1 className="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="block"
              >
                Bienvenue sur votre
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="block bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] bg-clip-text text-transparent"
              >
                tableau de bord
              </motion.span>
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-3 text-xs leading-relaxed text-[#ADD8E6]/90 sm:text-sm"
            >
              Gerez rendez-vous, dossiers patients et stocks depuis une interface intuitive,
              concue pour les praticiens d Agadir.
            </motion.p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-4 hidden overflow-hidden rounded-2xl shadow-2xl ring-2 ring-[#98FF98]/30 sm:mt-0 sm:block sm:w-48 lg:w-56"
        >
          <img src={CABINET_IMAGE} alt="Equipement dentaire" className="h-32 w-full object-cover lg:h-40" />
          <div className="bg-white/95 px-4 py-3 backdrop-blur-sm">
            <p className="text-xs font-bold text-[#1a4a4a]">Cabinet Dr. Alaoui</p>
            <p className="text-[10px] text-[#5a8a8a]">Agadir, Maroc</p>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default HeroSection;
