import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const HeroSection: React.FC = () => {
  const { hero } = portfolioData;

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex flex-col justify-center items-center pt-28 pb-16 px-4 sm:px-6 max-w-5xl mx-auto overflow-hidden"
    >
      {/* Background Ambient Glow with Blue Accent */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 dark:bg-sky-500/15 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Availability Status Badge */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/80 dark:bg-slate-900/80 border border-blue-200/80 dark:border-slate-800 text-xs font-semibold text-blue-800 dark:text-sky-300 mb-6 shadow-sm"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span>{hero.availabilityStatus}</span>
      </motion.div>

      {/* Degree Badge */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4"
      >
        <Award className="w-4 h-4 text-blue-600 dark:text-sky-400" />
        <span>{hero.degree}</span>
      </motion.div>

      {/* Main Headline Tagline */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-center text-slate-900 dark:text-slate-50 leading-[1.15] max-w-4xl mb-6"
      >
        Transformo procesos complejos en{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500 dark:from-sky-300 dark:via-blue-400 dark:to-indigo-300">
          plataformas digitales simples
        </span>{' '}
        y listas para crecer.
      </motion.h1>

      {/* Narrative Paragraph */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-base sm:text-lg text-slate-600 dark:text-slate-300 text-center max-w-2xl font-normal leading-relaxed mb-10"
      >
        {hero.narrativeIntro}
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
      >
        <a
          href="#projects"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-sky-400 dark:hover:bg-sky-300 text-white dark:text-slate-950 font-semibold text-sm transition-all duration-300 shadow-lg shadow-blue-600/20 dark:shadow-sky-400/20 hover:-translate-y-0.5 active:translate-y-0"
        >
          <span>{hero.ctaPrimary}</span>
          <ArrowDownRight className="w-4 h-4" />
        </a>

        <a
          href="#contact"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 font-semibold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 shadow-sm"
        >
          <span>{hero.ctaSecondary}</span>
        </a>
      </motion.div>
    </section>
  );
};
