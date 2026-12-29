'use client';
import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const sentiments = [
  {
    name: 'Chukwuemeka A.',
    initials: 'CA',
    role: 'CEO, Finance Group',
    context: 'Bespoke suit for a board meeting',
    text: '"The bespoke suit I commissioned for my board meeting was impeccable. The fit, the fabric choice, and the sharp silhouette surpassed my expectations of African tailoring."',
  },
  {
    name: 'Barrister Rotimi O.',
    initials: 'RO',
    role: 'Senior Counsel',
    context: 'Agbada for his daughter\'s wedding',
    text: '"I wore a Vee Agbada for my daughter\'s wedding. It was the talk of the event. The embroidery is sophisticated and modern, yet respects our heritage perfectly."',
  },
  {
    name: 'Amina R.',
    initials: 'AR',
    role: 'Operations Director',
    context: 'Executive uniforms, 50 units',
    text: '"We ordered branded uniforms for our executive team. The consistency across 50 units was flawless. Vee is our primary choice for corporate identity apparel."',
  },
  {
    name: 'Femi K.',
    initials: 'FK',
    role: 'Tech Consultant',
    context: 'Polos and hoodies for weekends',
    text: '"Their premium polos and hoodies are a staple for my weekend wardrobe. Even after many washes, the structure and color remain as vibrant as day one."',
  },
  {
    name: 'Segun A.',
    initials: 'SA',
    role: 'Managing Partner',
    context: 'Kaftans for daily business',
    text: '"Vee\'s kaftans have replaced my foreign shirts for daily business. They are breathable, expertly stitched, and project the right level of authority."',
  },
  {
    name: 'Kunle M.',
    initials: 'KM',
    role: 'Creative Lead',
    context: 'Wedding suit and groomsmen',
    text: '"I chose Vee for my wedding suit and my groomsmen. The coordination was seamless, and we all felt incredibly confident on the big day. Exceptional service."',
  },
  {
    name: 'Dr. Olayinka J.',
    initials: 'OJ',
    role: 'Medical Director',
    context: 'From signature tees to a three-piece suit',
    text: '"As a long-term client, I appreciate the consistency. Whether it is a signature tee or a full three-piece suit, the quality is always world-class."',
  },
];

const SocialProofRibbon = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="testimonials" className="testimonials-section py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-[clamp(1.5rem,5vw,4rem)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-[700px]">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold text-[#1C1C1E] leading-[1.05] tracking-tight"
            >
              What clients say <br />
              <span className="testimonials-dim-text">after wearing it</span>
            </motion.h2>
            <p className="mt-6 max-w-[560px] text-[16px] leading-relaxed text-[#475569]">
              Suits for the boardroom, agbada and kaftans for family occasions, and uniforms for executive teams.
            </p>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              aria-label="Previous testimonials"
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-[6px] bg-white border border-black/5 flex items-center justify-center text-[#1C1C1E] hover:bg-[#1A5276] hover:text-white transition-all duration-300 shadow-sm"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="Next testimonials"
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-[6px] bg-white border border-black/5 flex items-center justify-center text-[#1C1C1E] hover:bg-[#1A5276] hover:text-white transition-all duration-300 shadow-sm"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-8 pb-12 hide-scrollbar snap-x snap-mandatory -mx-[clamp(1.5rem,5vw,4rem)] px-[clamp(1.5rem,5vw,4rem)]"
        >
          {sentiments.map((s, i) => (
            <motion.article
              key={s.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="min-w-[320px] md:min-w-[400px] snap-center relative rounded-[6px] p-10 flex flex-col min-h-[400px] transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 testimonial-card shadow-sm"
            >
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center gap-4 mb-10">
                  <div
                    aria-hidden="true"
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[6px] bg-[#1A5276] text-[16px] font-bold tracking-wide text-white"
                  >
                    {s.initials}
                  </div>
                  <div>
                    <h3 className="font-bold text-[16px] text-[#1C1C1E] leading-tight">{s.name}</h3>
                    <p className="text-[12px] font-medium text-[#64748b]">{s.role}</p>
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-center">
                  <p className="text-[clamp(1.1rem,1.5vw,1.25rem)] font-medium leading-relaxed tracking-tight text-[#1C1C1E]">
                    {s.text}
                  </p>
                </div>

                <div className="mt-10 pt-8 border-t border-black/5">
                  <p className="text-[12px] font-bold uppercase tracking-widest text-[#1A5276]">
                    {s.context}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default SocialProofRibbon;
