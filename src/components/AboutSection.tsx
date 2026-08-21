import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const { about } = portfolioData;

  const philosophyIcons = [Layers, ShieldCheck, Zap];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 max-w-5xl mx-auto border-t border-slate-200/80 dark:border-slate-800/80">
      {/* Section Header */}
      <div className="mb-12">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400">
          Enfoque & Filosofía de Trabajo
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 mt-2">
          {about.title}
        </h2>
      </div>

      {/* Narrative Story Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        <div className="lg:col-span-7 space-y-5 text-slate-700 dark:text-slate-300 text-base leading-relaxed font-normal">
          {about.narrativeParagraphs.map((paragraph, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        {/* Metrics Column */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
          {about.metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-sky-500/30 transition-all shadow-sm"
            >
              <div className="text-xl sm:text-2xl font-extrabold text-blue-600 dark:text-sky-400 tracking-tight">
                {metric.value}
              </div>
              <div className="text-xs font-bold text-slate-900 dark:text-slate-100 mt-1">
                {metric.label}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-snug">
                {metric.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Core Philosophy Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {about.philosophyPoints.map((point, index) => {
          const Icon = philosophyIcons[index % philosophyIcons.length];
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-sky-500/30 transition-all duration-300 shadow-sm group"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-sky-950/50 text-blue-600 dark:text-sky-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-2">
                {point.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
