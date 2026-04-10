'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { label: 'Ana Sayfa', href: '#hero' },
  { label: 'Ürünler', href: '#products' },
  { label: 'Hakkımızda', href: '#about' },
  { label: 'Galeri', href: '#gallery' },
  { label: 'Süreç', href: '#process' },
  { label: 'İletişim', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-white/90 backdrop-blur-lg shadow-sm border-b border-black/5' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-8 h-18 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#1B2A4A] rounded-lg flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C4A87C" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            </div>
            <div>
              <span className="text-lg font-black tracking-widest text-[#1B2A4A]">STONECRAFT</span>
              <div className="text-[9px] tracking-[0.3em] text-[#8B7D6B] uppercase -mt-0.5">Natural Stone & Design</div>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {links.map(l => (
              <a key={l.href} href={l.href} className="px-3.5 py-2 text-[13px] font-medium text-[#2C2C2C]/70 hover:text-[#1B2A4A] transition-colors relative group">
                {l.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-[#C4A87C] transition-all group-hover:w-full" />
              </a>
            ))}
            <a href="#contact" className="ml-3 px-5 py-2 bg-[#1B2A4A] text-white text-[13px] font-semibold rounded-lg hover:bg-[#0F1B33] transition-colors">
              İletişim
            </a>
          </div>

          <button onClick={() => setOpen(!open)} className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5" aria-label="Menü">
            <motion.span animate={open ? { rotate: 45, y: 5 } : { rotate: 0 }} className="w-5 h-[1.5px] bg-[#1B2A4A] block" />
            <motion.span animate={open ? { opacity: 0 } : { opacity: 1 }} className="w-5 h-[1.5px] bg-[#1B2A4A] block" />
            <motion.span animate={open ? { rotate: -45, y: -5 } : { rotate: 0 }} className="w-5 h-[1.5px] bg-[#1B2A4A] block" />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-white/98 backdrop-blur-xl pt-20 px-6">
            <div className="flex flex-col gap-1 max-w-md mx-auto">
              {links.map((l, i) => (
                <motion.a key={l.href} href={l.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }} onClick={() => setOpen(false)} className="py-3.5 px-4 text-lg font-semibold text-[#1B2A4A] border-b border-black/5">{l.label}</motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
