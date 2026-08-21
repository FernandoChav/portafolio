import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'Inicio', href: '#hero', id: 'hero' },
    { name: 'Enfoque', href: '#about', id: 'about' },
    { name: 'Proyectos', href: '#projects', id: 'projects' },
    { name: 'Habilidades', href: '#skills', id: 'skills' },
    { name: 'Contacto', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Track active section for indicator highlight
      const sections = navLinks.map((link) => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(id);
    if (targetElement) {
      const headerOffset = 90;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(id);
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 transition-all duration-300">
      <nav
        className={`max-w-6xl mx-auto rounded-2xl px-5 py-3 transition-all duration-500 backdrop-blur-md flex items-center justify-between ${
          scrolled
            ? 'bg-white/90 dark:bg-slate-950/85 border border-slate-200/80 dark:border-slate-800/80 shadow-lg shadow-blue-950/5 dark:shadow-black/50'
            : 'bg-white/60 dark:bg-slate-950/40 border border-slate-200/40 dark:border-transparent'
        }`}
      >
        {/* Logo / Monogram */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, 'hero')}
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Ir al inicio"
        >
          <div className="w-9 h-9 rounded-xl bg-blue-600 dark:bg-sky-400 text-white dark:text-slate-950 flex items-center justify-center font-extrabold text-sm shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
            FC
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-1.5 leading-tight">
              Fernando Chávez
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </span>
            <span className="text-[10px] font-semibold text-blue-600 dark:text-sky-400">
              Full Stack & Software
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links with Active State & Smooth Scroll */}
        <div className="hidden md:flex items-center gap-1 bg-slate-100/90 dark:bg-slate-900/80 p-1.5 rounded-full border border-slate-200/80 dark:border-slate-800/80">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative px-4 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 ${
                  isActive
                    ? 'text-blue-600 dark:text-sky-300 bg-white dark:bg-slate-800 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-sky-300 hover:bg-white/60 dark:hover:bg-slate-800/40'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* Theme Switcher Button & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          {/* Smooth Dark/Light Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="relative p-2.5 rounded-full bg-slate-100 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-amber-300 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-slate-700 hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-none shadow-sm"
            aria-label={`Cambiar a modo ${theme === 'dark' ? 'claro' : 'oscuro'}`}
            title={`Cambiar a modo ${theme === 'dark' ? 'claro' : 'oscuro'}`}
          >
            <motion.div
              initial={false}
              animate={{ rotate: theme === 'dark' ? 0 : 180, scale: [0.85, 1] }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="flex items-center justify-center"
            >
              {theme === 'dark' ? (
                <Moon className="w-4 h-4 text-amber-300" />
              ) : (
                <Sun className="w-4 h-4 text-blue-600" />
              )}
            </motion.div>
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 focus:outline-none"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden mt-2 max-w-6xl mx-auto rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 p-4 shadow-xl backdrop-blur-lg flex flex-col gap-2"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.id)}
              className={`px-4 py-2.5 text-sm font-semibold rounded-xl transition-all ${
                activeSection === link.id
                  ? 'bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-sky-300'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </header>
  );
};
