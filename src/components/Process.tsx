'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  { num: '01', title: 'Keşif & Danışmanlık', desc: 'Projeye özel taş seçimi, teknik analiz ve bütçe planlaması. Uzman ekibimiz mekanınızı yerinde inceler.' },
  { num: '02', title: 'Tasarım & Görselleştirme', desc: '3D görselleştirme ve mock-up üretimi. Projenin bitmiş halini önceden görmenizi sağlıyoruz.' },
  { num: '03', title: 'Üretim & İşçilik', desc: 'Modern CNC makineler ve usta ellerde hassas kesim, kalıplama ve yüzey işlemleri.' },
  { num: '04', title: 'Montaj & Teslimat', desc: 'Profesyonel montaj ekibimizle hatasız uygulama ve zamanında teslimat garantisi.' },
];

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.12 } }) };

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="process" className="py-24 lg:py-32 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-5 lg:px-8">
        <motion.div variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0} className="text-center mb-16">
          <span className="text-[11px] font-bold tracking-[0.3em] text-[#C4A87C] uppercase">Çalışma Süreci</span>
          <h2 className="text-3xl sm:text-4xl font-black mt-3 mb-4 text-[#1B2A4A]">Adım Adım <span className="text-[#C4A87C]">Mükemmellik</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-[#C4A87C]/0 via-[#C4A87C]/30 to-[#C4A87C]/0" />

          {steps.map((step, i) => (
            <motion.div key={step.num} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={i + 1} className="relative text-center">
              <div className="w-12 h-12 bg-[#1B2A4A] rounded-full flex items-center justify-center mx-auto mb-5 relative z-10">
                <span className="text-sm font-black text-[#C4A87C]">{step.num}</span>
              </div>
              <h3 className="text-base font-bold text-[#1B2A4A] mb-3">{step.title}</h3>
              <p className="text-sm text-[#6B6560] leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
