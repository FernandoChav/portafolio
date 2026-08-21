import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Target, Lightbulb, ArrowRight } from 'lucide-react';
import type { Project } from '../types/portfolio';
import { GithubIcon } from './SocialIcons';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col justify-between rounded-3xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 hover:border-blue-500/50 dark:hover:border-sky-500/50 hover:shadow-xl hover:shadow-blue-500/5 dark:hover:shadow-sky-500/10 p-6 sm:p-7 transition-all duration-300 overflow-hidden shadow-sm"
    >
      {/* Top blue highlight line on hover */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-sky-400 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div>
        {/* Header Badges & Category */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 dark:bg-slate-800/80 text-blue-700 dark:text-sky-300 border border-blue-200/60 dark:border-slate-700/60">
            {project.category}
          </span>
          {project.metricsHighlight && (
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
              {project.metricsHighlight}
            </span>
          )}
        </div>

        {/* Title & Subtitle */}
        <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50 tracking-tight group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors mb-1.5 leading-snug">
          {project.title}
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mb-5">
          {project.subtitle}
        </p>

        {/* Narrative Story Preview */}
        <div className="space-y-3.5 mb-6 text-xs">
          {/* El Reto */}
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-rose-600 dark:text-rose-400">
              <Target className="w-3.5 h-3.5" />
              <span>El Reto</span>
            </div>
            <p className="line-clamp-2 leading-relaxed text-slate-600 dark:text-slate-400 font-normal">
              {project.storyChallenge}
            </p>
          </div>

          {/* Cómo lo Solucioné */}
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-blue-600 dark:text-sky-400">
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Cómo lo Solucioné</span>
            </div>
            <p className="line-clamp-2 leading-relaxed text-slate-600 dark:text-slate-400 font-normal">
              {project.storySolution}
            </p>
          </div>
        </div>
      </div>

      <div>
        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="px-2 py-1 rounded-lg text-[11px] font-medium text-slate-500">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        {/* Action Row */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
          <button
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
          >
            <span>Leer Historia Completa</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-blue-600 dark:text-sky-400" />
          </button>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="GitHub Repository"
                title="Ver código fuente"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl text-slate-500 hover:text-blue-600 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Live Demo"
                title="Ver demo"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
