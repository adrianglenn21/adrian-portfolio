import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const links = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <>
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/70 backdrop-blur-md">
      <nav aria-label="Primary" className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between px-5 md:px-10">
        <a href="#top" className="font-display text-lg font-extrabold tracking-tight text-white">
          ADRIAN<span className="text-signal">.</span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-muted transition-colors hover:text-white">{l.label}</a>
            </li>
          ))}
          <li>
            <a href="#contact" className="inline-flex items-center gap-1.5 border border-line px-4 py-2 text-sm text-white transition-colors hover:border-signal hover:text-signal">
              Get in touch <ArrowUpRight size={15} aria-hidden />
            </a>
          </li>
        </ul>
        <button
          type="button" className="p-2 text-white md:hidden" aria-expanded={open} aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
    </header>
    {/* Outside the blurred header: backdrop-filter would trap position:fixed to the header box */}
    {open && (
      <ul id="mobile-nav" className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto border-t border-line bg-ink px-5 py-4 md:hidden">
        {links.map((l) => (
          <li key={l.href} className="border-b border-line last:border-0">
            <a href={l.href} onClick={() => setOpen(false)} className="block py-3.5 font-display text-2xl font-bold text-white">{l.label}</a>
          </li>
        ))}
      </ul>
    )}
    </>
  );
}
