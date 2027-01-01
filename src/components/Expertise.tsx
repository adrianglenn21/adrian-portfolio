import { useState } from 'react';
import { Plus } from 'lucide-react';
import { expertise } from '../data/content';
import { techIconUrl } from '../data/techIcons';

export default function Expertise() {
  const [active, setActive] = useState<number | null>(0);
  return (
    <div className="border-t border-line">
      {expertise.map((group, i) => {
        const open = active === i;
        return (
          <div key={group.title} className="border-b border-line">
            <button
              type="button" aria-expanded={open} aria-controls={`exp-panel-${i}`} id={`exp-btn-${i}`}
              onClick={() => setActive(open ? null : i)}
              className="flex w-full items-baseline gap-4 px-1 py-6 text-left md:gap-10 md:py-8"
            >
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
              <span className="flex-1 font-display text-2xl font-bold tracking-tight text-white md:text-4xl">{group.title}</span>
              <span className="hidden max-w-xs text-sm text-muted lg:block">{group.summary}</span>
              <Plus size={22} aria-hidden className={`shrink-0 text-signal transition-transform duration-300 ${open ? 'rotate-45' : ''}`} />
            </button>
            {open && (
              <div id={`exp-panel-${i}`} role="region" aria-labelledby={`exp-btn-${i}`} className="px-1 pb-8 md:pl-[4.5rem]">
                <p className="mb-5 max-w-xl text-sm text-muted lg:hidden">{group.summary}</p>
                <ul className="flex flex-wrap gap-2" aria-label={`${group.title} technologies`}>
                  {group.technologies.map((t) => (
                    <li key={t} className="inline-flex items-center gap-2 border border-line px-3.5 py-1.5 font-mono text-xs text-silver transition-colors hover:border-signal hover:text-white">
                      {techIconUrl(t) && (
                        <img src={techIconUrl(t)} alt="" aria-hidden width={14} height={14} loading="lazy" decoding="async" className="h-3.5 w-3.5 shrink-0" />
                      )}
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
