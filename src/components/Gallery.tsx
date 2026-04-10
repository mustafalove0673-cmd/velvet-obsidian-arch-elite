'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const items = [
  { title: 'Grand Hotel Lobby', cat: 'Otel', color: '#1B2A4A' },
  { title: 'Villa Bath Suite', cat: 'Villa', color: '#C4A87C' },
  { title: 'Corporate HQ Entrance', cat: 'Ofis', color: '#8B7D6B' },
  { title: 'Luxury Restaurant', cat: 'Restoran', color: '#1B2A4A' },
  { title: 'Spa & Wellness', cat: 'Spa', color: '#C9B99A' },
  { title: 'Penthouse Terrace', cat: 'Penthouse', color: '#E8E3DB' },
  { title: 'Museum Interior', cat: 'Müze', color: '#D5CFC5' },
  { title: 'Boutique Retail', cat: 'Mağaza', color: '#1B2A4A' },
];

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08 } }) };

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-[#F5F2ED]">
      <div ref={ref} className="max-w-7xl mx-auto px-5 lg:px-8">
        <motion.div variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0} className="text-center mb-14">
          <span className="text-[11px] font-bold tracking-[0.3em] text-[#C4A87C] uppercase">Proje Galerisi</span>
          <h2 className="text-3xl sm:text-4xl font-black mt-3 mb-4 text-[#1B2A4A]">Tamamlanan <span className="text-[#C4A87C]">Projeler</span></h2>
          <p className="max-w-lg mx-auto text-sm text-[#6B6560]">Hayal edilen her projeye dokunuyoruz</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={i + 1}
              onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}
              className={`group relative aspect-[3/4] rounded-xl overflow-hidden cursor-pointer transition-all duration-500 ${i === 0 || i === 5 ? 'md:row-span-2 aspect-auto' : ''}`}
              style={{ backgroundColor: item.color }}
            >
              <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence baseFrequency='0.7' numOctaves='3'/%3E%3C/filter%3E%3Crect width='80' height='80' filter='url(%23g)'/%3E%3C/svg%3E")`,
              }} />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500" />
              <motion.div
                animate={{ opacity: hovered === i ? 1 : 0, y: hovered === i ? 0 : 10 }}
                className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent"
              >
                <span className="text-[10px] font-bold text-[#C4A87C] tracking-wider">{item.cat}</span>
                <h3 className="text-sm font-bold text-white">{item.title}</h3>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
