'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const products = [
  { title: 'Mermer', desc: 'Beyaz Carrara, Calacatta, Statuario gibi seçkin mermer çeşitleri. Zemin, tezgah ve duvar kaplamalarında şıklık.', color: '#E8E3DB' },
  { title: 'Granit', desc: 'Dayanıklı ve etkileyici granit collection. Mutfak tezgahlarından dış cephe kaplamalarına geniş kullanım alanı.', color: '#D5CFC5' },
  { title: 'Traverten', desc: 'Sıcak tonları ve doğal delikli yapısıyla benzersiz bir estetik. Havuz başı, banyo ve teras kaplamalarında ideal.', color: '#C9B99A' },
  { title: 'Dekoratif Taş', desc: 'Doğal taş duvar panelleri, mozaikler ve özel kesim taşlar. İç ve dış mekanda karakterli yüzeyler.', color: '#8B7D6B' },
  { title: 'Onyx & Semiprecious', desc: 'Nadir ve gösterişli oniks taşları. Lüks otel, restoran ve özel villa projelerinin vazgeçilmezi.', color: '#1B2A4A' },
  { title: 'Özel Tasarım', desc: 'Projenize özel kesim, boyut ve finisaj. Mimari projeler için birebir çözüm üretimi.', color: '#C4A87C' },
];

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08 } }) };

export default function Products() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="products" className="py-24 lg:py-32 bg-[#F5F2ED]">
      <div ref={ref} className="max-w-7xl mx-auto px-5 lg:px-8">
        <motion.div variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0} className="text-center mb-14">
          <span className="text-[11px] font-bold tracking-[0.3em] text-[#C4A87C] uppercase">Ürünlerimiz</span>
          <h2 className="text-3xl sm:text-4xl font-black mt-3 mb-4 text-[#1B2A4A]">Doğal Taş <span className="text-[#C4A87C]">Koleksiyonu</span></h2>
          <p className="max-w-lg mx-auto text-sm text-[#6B6560]">40&apos;tan fazla doğal taş çeşidi ile her zevke ve ihtiyaca uygun çözümler sunuyoruz</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((p, i) => (
            <motion.div
              key={p.title} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={i + 1}
              className="group bg-white rounded-2xl overflow-hidden border border-black/5 hover:shadow-xl hover:shadow-black/5 transition-all duration-500 cursor-pointer"
            >
              {/* Color block */}
              <div className="h-44 relative overflow-hidden" style={{ backgroundColor: p.color }}>
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='t'%3E%3CfeTurbulence baseFrequency='0.8' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23t)'/%3E%3C/svg%3E")`,
                }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                <div className="absolute bottom-4 left-5">
                  <h3 className="text-xl font-black text-white drop-shadow">{p.title}</h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm text-[#6B6560] leading-relaxed">{p.desc}</p>
                <div className="mt-4 flex items-center gap-2 text-xs font-bold text-[#1B2A4A] group-hover:text-[#C4A87C] transition-colors">
                  <span>Detaylı Bilgi</span>
                  <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
