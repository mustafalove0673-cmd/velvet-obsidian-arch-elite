'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-end pb-16 lg:pb-24 overflow-hidden">
      {/* Background - natural stone texture simulation */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B2A4A] via-[#2A3A5C] to-[#F5F2ED]" />
        {/* Stone grain texture */}
        <div className="absolute inset-0 opacity-[0.06]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`,
        }} />
        {/* Warm accent glow */}
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[400px] bg-[#C4A87C]/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-[#8B7D6B]/10 rounded-full blur-[100px]" />
        {/* Decorative lines */}
        <div className="absolute top-32 left-8 w-16 h-px bg-[#C4A87C]/30" />
        <div className="absolute top-32 left-8 w-px h-12 bg-[#C4A87C]/20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur border border-white/10 rounded-full mb-8">
            <span className="w-1.5 h-1.5 bg-[#C4A87C] rounded-full" />
            <span className="text-xs font-medium text-white/70 tracking-wider">25 YILLIK UZMANLIK &bull; DOĞAL TAŞ</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] mb-6 text-white">
            Doğanın
            <span className="block text-[#C4A87C]">Zarafetini</span>
            Mekanlarınıza Taşıyoruz
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="text-base sm:text-lg text-white/50 leading-relaxed mb-10 max-w-xl">
            Mermer, granit ve doğal taş ürünleriyle mekanlarınıza eşsiz bir karakter kazandırıyoruz. Her proje, doğanın milyonlarca yıllık sanatını modern tasarımla buluşturur.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="flex flex-wrap gap-4">
            <a href="#products" className="px-7 py-3.5 bg-[#C4A87C] text-[#1B2A4A] font-bold rounded-lg hover:bg-[#D4B88C] transition-colors text-sm">
              Ürünlerimizi Keşfedin
            </a>
            <a href="#about" className="px-7 py-3.5 border border-white/20 text-white/80 font-medium rounded-lg hover:bg-white/10 transition-colors text-sm">
              Hikayemiz
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="mt-16 flex flex-wrap gap-10">
            {[{ n: '500+', l: 'Tamamlanan Proje' }, { n: '25+', l: 'Yıllık Deneyim' }, { n: '40+', l: 'Taş Çeşidi' }, { n: '%100', l: 'Doğal Ürün' }].map(s => (
              <div key={s.l}>
                <div className="text-2xl font-black text-[#C4A87C]">{s.n}</div>
                <div className="text-xs text-white/30 mt-0.5">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
