import React from 'react';
import { motion as Motion } from 'framer-motion';

export const GlassCard = ({ children, className = '', ...props }) => (
  <Motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    whileHover={{ scale: 1.01 }}
    className={`glass-card p-6 ${className}`}
    {...props}
  >
    {children}
  </Motion.div>
);

export const GlassButton = ({ children, className = '', variant = 'primary', ...props }) => (
  <Motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className={`btn-primary ${className} ${variant === 'outline' ? 'bg-transparent border border-white/10 hover:border-white/20' : ''}`}
    {...props}
  >
    {children}
  </Motion.button>
);

export const GlassInput = ({ label, className = '', ...props }) => (
  <div className="flex flex-col gap-2 group">
    {label && <label className="text-sm font-medium text-slate-400 ml-1 group-focus-within:text-blue-400 transition-colors">{label}</label>}
    <input
      className={`bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all ${className}`}
      {...props}
    />
  </div>
);
