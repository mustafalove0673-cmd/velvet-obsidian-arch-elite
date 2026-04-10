'use client';

import { motion } from 'framer-motion';

const footerLinks = {
  'Ürünler': ['Mermer', 'Granit', 'Traverten', 'Dekoratif Taş', 'Onyx', 'Özel Tasarım'],
  'Şirket': ['Hakkımızda', 'Galeri', 'Kariyer', 'Blog'],
  'Destek': ['İletişim', 'SSS', 'Garanti', 'Gizlilik'],
};

export default function Footer() {
  return (
    <footer className="bg-[#1B2A4A] text-white/60">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C4A87C" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
              </div>
              <span className="text-base font-black tracking-widest text-white">STONECRAFT</span>
            </div>
            <p className="text-sm leading-relaxed mb-5 text-white/30">Doğal taş sektöründe 25 yılı aşkın tecrübe. Kalite, estetik ve güvenilirlik.</p>
            <div className="flex gap-2">
              {['instagram', 'facebook', 'twitter', 'linkedin'].map(s => (
                <a key={s} href="#" className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors text-white/40 hover:text-[#C4A87C]" aria-label={s}>
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /></svg>
                </a>
              ))}
            </div>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-bold text-[#C4A87C] tracking-wider mb-4 uppercase">{title}</h4>
              <ul className="space-y-2.5">{links.map(l => <li key={l}><a href="#" className="text-sm text-white/30 hover:text-white/70 transition-colors">{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/20">&copy; {new Date().getFullYear()} STONECRAFT. Tüm hakları saklıdır.</p>
          <p className="text-xs text-white/10">Designed with natural elegance</p>
        </div>
      </div>
    </footer>
  );
}
