import { motion } from 'framer-motion';
import { ArrowUpRight, Eye, Layers } from 'lucide-react';
import { cardEntrance, imageReveal } from '../utils/motion';
import Button from './Button';

export default function ProjectCard({ project, onViewDetails }) {
  const { title, category, shortDescription, techStack, previewTheme, liveUrl, hasExternalLiveUrl } =
    project;

  const handleLivePreview = () => {
    if (hasExternalLiveUrl && liveUrl) {
      window.open(liveUrl, '_blank', 'noopener,noreferrer');
    } else {
      onViewDetails(project);
    }
  };

  return (
    <motion.article
      variants={cardEntrance}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#171717] transition-colors duration-300 hover:border-[#FF6B2C]/45"
    >
      {/* Architectural Project Preview Canvas (honest showcase without fabricated screenshots) */}
      <motion.div
        variants={imageReveal}
        whileTap={{ scale: 0.99 }}
        onClick={() => onViewDetails(project)}
        className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-white/10 bg-[#111111] p-5 sm:p-6"
      >
        <div className="bg-grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#FF6B2C]/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="relative z-10 flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#090909]/90 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6B2C]/30 bg-[#FF6B2C]/10 px-2.5 py-1 text-[11px] font-medium text-[#FF6B2C]">
              <Layers className="h-3 w-3" aria-hidden="true" />
              {previewTheme.badge}
            </span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-[#FF6B2C]" />
            </div>
          </div>

          <div className="my-auto py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
              {previewTheme.uiLabel}
            </p>
            <h4 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              {title}
            </h4>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {previewTheme.highlights.map((item) => (
              <span
                key={item}
                className="rounded-md border border-white/10 bg-[#171717] px-2 py-0.5 text-[11px] text-[#A1A1AA]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#FF6B2C]">
            {category}
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold text-white">{title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            {shortDescription}
          </p>

          {/* Tech Stack */}
          <div className="mt-5 flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/10 bg-[#111111] px-2.5 py-1 text-xs font-medium text-white/85"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row">
          <Button
            variant="primary"
            size="sm"
            onClick={handleLivePreview}
            className="w-full sm:flex-1"
          >
            Live Preview
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onViewDetails(project)}
            className="w-full sm:flex-1"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            View Details
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
