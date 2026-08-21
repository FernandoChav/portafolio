import React from 'react';
import { motion } from 'framer-motion';
import { Server, Layout, Cloud, Workflow, Cpu, Database, Check } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import type { SkillCategory } from '../types/portfolio';

const iconMap: Record<string, React.ElementType> = {
  Server,
  Layout,
  Cloud,
  Workflow,
  Cpu,
  Database,
};

export const SkillsSection: React.FC = () => {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 max-w-5xl mx-auto border-t border-slate-200/80 dark:border-slate-800/80">
      {/* Section Header */}
      <div className="mb-12">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400">
          Capacidades & Tecnologías
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 mt-2">
          Dominios Técnicos
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-xl">
          Especialización basada en la resolución de problemas reales, con énfasis profundo en arquitectura Backend y desarrollo Full Stack.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {skills.map((category: SkillCategory, index: number) => {
          const Icon = iconMap[category.iconName] || Server;

          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-7 rounded-3xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-slate-700 transition-all duration-300 flex flex-col justify-between shadow-sm"
            >
              <div>
                {/* Category Icon & Name */}
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-blue-50 dark:bg-sky-950/60 text-blue-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
                    {category.categoryName}
                  </h3>
                </div>

                {/* Domain Narrative Description */}
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6 font-normal">
                  {category.narrative}
                </p>
              </div>

              {/* Skill Pill Badges */}
              <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800/70 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/60"
                    >
                      <Check className="w-3 h-3 text-blue-600 dark:text-sky-400" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
