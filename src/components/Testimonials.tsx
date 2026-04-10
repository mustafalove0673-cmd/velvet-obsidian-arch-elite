'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const testimonials = [
  { name: 'Kaan Eren', role: 'Otel Yatırımcısı', text: 'Lobimizdeki mermer kaplama mükemmel oldu. Stonecraft ekibi her detayı özenle ele aldı ve projeyi zamanında teslim etti.' },
  { name: 'Selin Aksoy', role: 'İç Mimari Tasarımcı', text: 'Oniks taşı uygulaması benim için hayal kırıklığı olmadı. Görselleştirme aşamasında bile sonucu tahmin edebiliyordum.' },
  { name: 'Burak Yıldırım', role: 'Villa Sahibi', text: 'Banyo ve mutfakta kullandığımız traverten kaplamalar evimize bambaşka bir hava kattı. Çok memnunuz.' },
  { name: 'Deniz Korkmaz', role: 'Restorateur', text: 'Restoranımızın atmosferi doğal taş duvar panelleri ile tamamen değişti. Müşterilerimiz çok beğeniyor.' },
];

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }) };

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [active, setActive] = useState(0);

  return (
    <section className="py-24 lg:py-32 bg-[#1B2A4A] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23n)'/%3E%3C/svg%3E")`,
      }} />
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8">
        <motion.div variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0} className="text-center mb-14">
          <span className="text-[11px] font-bold tracking-[0.3em] text-[#C4A87C] uppercase">Referanslar</span>
          <h2 className="text-3xl sm:text-4xl font-black mt-3 mb-4 text-white">Müşterilerimiz <span className="text-[#C4A87C]">Ne Diyor?</span></h2>
        </motion.div>

        {/* Desktop */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={i + 1} className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur">
              <div className="flex gap-0.5 mb-4">{[...Array(5)].map((_, j) => <svg key={j} className="w-3.5 h-3.5 text-[#C4A87C]" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}</div>
              <p className="text-sm text-white/50 leading-relaxed mb-5 italic">&quot;{t.text}&quot;</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-[#C4A87C] rounded-full flex items-center justify-center text-[#1B2A4A] font-bold text-xs">{t.name[0]}</div>
                <div><div className="text-sm font-bold text-white">{t.name}</div><div className="text-[11px] text-white/30">{t.role}</div></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile */}
        <div className="md:hidden">
          <motion.div key={active} initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }} className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur">
            <div className="flex gap-0.5 mb-4">{[...Array(5)].map((_, j) => <svg key={j} className="w-3.5 h-3.5 text-[#C4A87C]" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}</div>
            <p className="text-sm text-white/50 leading-relaxed mb-5 italic">&quot;{testimonials[active].text}&quot;</p>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#C4A87C] rounded-full flex items-center justify-center text-[#1B2A4A] font-bold text-xs">{testimonials[active].name[0]}</div>
              <div><div className="text-sm font-bold text-white">{testimonials[active].name}</div><div className="text-[11px] text-white/30">{testimonials[active].role}</div></div>
            </div>
          </motion.div>
          <div className="flex justify-center gap-2 mt-5">{testimonials.map((_, i) => <button key={i} onClick={() => setActive(i)} className={`w-2 h-2 rounded-full transition-all cursor-pointer ${i === active ? 'bg-[#C4A87C] w-6' : 'bg-white/20'}`} />)}</div>
        </div>
      </div>
    </section>
  );
}
