'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }) };

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="contact" className="py-24 lg:py-32 bg-[#F5F2ED]">
      <div ref={ref} className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <motion.div variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0}>
            <span className="text-[11px] font-bold tracking-[0.3em] text-[#C4A87C] uppercase">İletişim</span>
            <h2 className="text-3xl sm:text-4xl font-black mt-3 mb-6 text-[#1B2A4A] leading-tight">
              Projenizi <span className="text-[#C4A87C]">Birlikte</span> Planlayalım
            </h2>
            <p className="text-sm text-[#6B6560] leading-relaxed mb-10">
              Ücretsiz keşif ve danışmanlık için bizimle iletişime geçin. Uzman ekibimiz en kısa sürede size dönüş yapacaktır.
            </p>

            <div className="space-y-5">
              {[
                { icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>, label: 'Adres', value: 'İstanbul, Türkiye' },
                { icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>, label: 'Telefon', value: '+90 (212) 000 00 00' },
                { icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>, label: 'E-posta', value: 'info@stonecraft.com.tr' },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-black/5">
                  <div className="w-10 h-10 bg-[#1B2A4A] rounded-lg flex items-center justify-center text-[#C4A87C] shrink-0">{item.icon}</div>
                  <div><div className="text-xs font-bold text-[#8B7D6B] mb-1">{item.label}</div><div className="text-sm font-semibold text-[#1B2A4A]">{item.value}</div></div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={1} className="bg-white rounded-2xl p-8 border border-black/5 shadow-sm">
            <h3 className="text-lg font-bold text-[#1B2A4A] mb-6">Ücretsiz Teklif Alın</h3>
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="text-xs font-semibold text-[#6B6560] mb-1.5 block">Ad Soyad</label><input type="text" className="w-full px-4 py-3 bg-[#F5F2ED] rounded-lg text-sm border border-transparent focus:border-[#C4A87C] outline-none transition-colors" placeholder="Adınız Soyadınız" /></div>
                <div><label className="text-xs font-semibold text-[#6B6560] mb-1.5 block">Telefon</label><input type="tel" className="w-full px-4 py-3 bg-[#F5F2ED] rounded-lg text-sm border border-transparent focus:border-[#C4A87C] outline-none transition-colors" placeholder="+90 (___) ___ __ __" /></div>
              </div>
              <div><label className="text-xs font-semibold text-[#6B6560] mb-1.5 block">E-posta</label><input type="email" className="w-full px-4 py-3 bg-[#F5F2ED] rounded-lg text-sm border border-transparent focus:border-[#C4A87C] outline-none transition-colors" placeholder="ornek@email.com" /></div>
              <div><label className="text-xs font-semibold text-[#6B6560] mb-1.5 block">Proje Detayı</label><textarea rows={4} className="w-full px-4 py-3 bg-[#F5F2ED] rounded-lg text-sm border border-transparent focus:border-[#C4A87C] outline-none transition-colors resize-none" placeholder="Projeniz hakkında kısaca bilgi verin..." /></div>
              <button className="w-full py-3.5 bg-[#1B2A4A] text-white font-bold rounded-lg hover:bg-[#0F1B33] transition-colors text-sm cursor-pointer">
                Teklif Talep Et
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
