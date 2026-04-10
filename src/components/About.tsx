'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }) };

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="about" className="py-24 lg:py-32 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0} className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#E8E3DB]">
              <div className="absolute inset-0 opacity-30" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='150' height='150' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='a'%3E%3CfeTurbulence baseFrequency='0.5' numOctaves='5'/%3E%3C/filter%3E%3Crect width='150' height='150' filter='url(%23a)'/%3E%3C/svg%3E")`,
              }} />
              <div className="absolute inset-0 bg-gradient-to-br from-[#1B2A4A]/20 via-transparent to-[#C4A87C]/20" />
            </div>
            <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute -bottom-5 -right-3 bg-[#1B2A4A] text-white rounded-xl p-5 shadow-xl">
              <div className="text-3xl font-black text-[#C4A87C]">25+</div>
              <div className="text-[10px] text-white/50 tracking-wider">YILLIK TECRÜBE</div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <div>
            <motion.span variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={1} className="text-[11px] font-bold tracking-[0.3em] text-[#C4A87C] uppercase">Hakkımızda</motion.span>
            <motion.h2 variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={2} className="text-3xl sm:text-4xl font-black mt-3 mb-6 text-[#1B2A4A] leading-tight">
              Doğanın Sanatına <br /><span className="text-[#C4A87C]">Saygı Duyuyoruz</span>
            </motion.h2>
            <motion.p variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={3} className="text-sm text-[#6B6560] leading-relaxed mb-6">
              25 yılı aşkın süredir doğal taş sektöründe faaliyet gösteriyoruz. Türkiye&apos;nin ve dünyanın en kaliteli taş ocaklarından seçtiğimiz bloklar, modern tesislerimizde ustalıkla işleniyor.
            </motion.p>
            <motion.p variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={4} className="text-sm text-[#6B6560] leading-relaxed mb-8">
              Her projemizde doğanın milyonlarca yıllık oluşumuna saygı duyarak, minimum atık ve maksimum verim prensibiyle çalışıyoruz. Sürdürülebilirlik, iş modelimizin merkezinde yer alıyor.
            </motion.p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { n: '500+', t: 'Proje' }, { n: '40+', t: 'Taş Çeşidi' },
                { n: '15+', t: 'Ülkeye İhracat' }, { n: '50+', t: 'Uzman Ekip' },
              ].map((s, i) => (
                <motion.div key={s.t} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={5 + i} className="text-center p-4 bg-[#F5F2ED] rounded-xl">
                  <div className="text-xl font-black text-[#1B2A4A]">{s.n}</div>
                  <div className="text-xs text-[#8B7D6B]">{s.t}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
