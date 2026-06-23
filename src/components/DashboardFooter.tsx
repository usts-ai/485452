import React from 'react';
import { motion } from 'framer-motion';

const socialLinks = [
  { name: 'LinkedIn', icon: 'in' },
  { name: 'Facebook', icon: 'fb' },
  { name: 'Instagram', icon: 'ig' },
  { name: 'Twitter', icon: 'tw' },
];

const footerLinks = [
  { label: 'Mentions legales', href: '#' },
  { label: 'Politique de confidentialite', href: '#' },
  { label: 'Support technique', href: '#' },
  { label: 'Documentation', href: '#' },
];

const DashboardFooter: React.FC = () => (
  <motion.footer
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    className="mt-8 border-t border-[#ADD8E6]/30 bg-gradient-to-b from-white to-[#E6E6FA]/30"
  >
    <div className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#98FF98] to-[#ADD8E6]">
              <span className="text-xs font-bold text-[#1a4a4a]">D</span>
            </div>
            <span className="font-bold text-[#1a4a4a]">Dentapro</span>
          </div>
          <p className="text-xs leading-relaxed text-[#5a8a8a]">
            Solution complete de gestion de cabinet dentaire pour les praticiens marocains.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#1a4a4a]">Liens utiles</h4>
          <ul className="space-y-2">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <motion.a
                  href={link.href}
                  whileHover={{ x: 4, color: '#1a4a4a' }}
                  className="text-xs text-[#5a8a8a] transition-colors"
                >
                  {link.label}
                </motion.a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#1a4a4a]">Contact</h4>
          <ul className="space-y-2 text-xs text-[#5a8a8a]">
            <li>Agadir, Maroc</li>
            <li>contact@dentapro.ma</li>
            <li>+212 5 28 00 00 00</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#1a4a4a]">Reseaux sociaux</h4>
          <div className="flex gap-2">
            {socialLinks.map((social) => (
              <motion.a
                key={social.name}
                href="#"
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F5F5] text-[10px] font-bold text-[#2d6a6a] ring-1 ring-[#ADD8E6]/30 transition-colors hover:bg-[#98FF98]/30"
                aria-label={social.name}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#ADD8E6]/20 pt-6 sm:flex-row"
      >
        <p className="text-[10px] text-[#5a8a8a]">
          2026 Dentapro. Tous droits reserves. Conforme RGPD.
        </p>
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="flex items-center gap-1.5 text-[10px] text-[#98FF98]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#98FF98]" />
          Systeme operationnel
        </motion.div>
      </motion.div>
    </div>
  </motion.footer>
);

export default DashboardFooter;
