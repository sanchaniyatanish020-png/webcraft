import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { technologies } from '../data/technologies';
import { VIEWPORT_CONFIG, cardEntrance, staggerContainer } from '../utils/motion';

export default function Technologies() {
  return (
    <section id="technologies" className="bg-[#090909] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Tech Stack"
          title="POWERED BY MODERN TECHNOLOGY."
          highlightWord="MODERN"
          subtitle="We build on proven, industry-standard technologies chosen for speed, maintainability, and long-term scalability."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-12 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5 sm:gap-4"
        >
          {technologies.map((tech, idx) => (
            <motion.div
              key={tech.name}
              variants={cardEntrance}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="group flex flex-col items-start justify-between rounded-2xl border border-white/10 bg-[#171717] p-4 transition-colors duration-300 hover:border-[#FF6B2C]/50 sm:p-5"
            >
              <motion.div
                animate={{ y: [0, -2.5, 0] }}
                transition={{
                  duration: 3.5 + (idx % 3) * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF6B2C]/25 bg-[#111111] font-display text-sm font-bold text-[#FF6B2C] transition-colors group-hover:bg-[#FF6B2C] group-hover:text-white"
              >
                {tech.short}
              </motion.div>

              <div>
                <h3 className="font-display text-base font-bold text-white">{tech.name}</h3>
                <p className="mt-0.5 text-xs text-[#A1A1AA]">{tech.category}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
