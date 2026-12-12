import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

/**
 * Footer modeled directly after reference (00:52-00:54) with saty wordmark
 * and 4-column sitemap / elsewhere / based / profile block.
 */
export default function Footer() {
  const { brand, contact, footer, hero } = portfolioData;
  const [istTime, setIstTime] = useState('17:41 GMT+5:30');

  useEffect(() => {
    const sync = () => {
      try {
        const now = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setIstTime(`${now} GMT+5:30`);
      } catch {
        setIstTime('GMT+5:30');
      }
    };
    sync();
    const id = setInterval(sync, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="border-t border-line bg-canvas pt-16 pb-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Wordmark Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-line pb-12 sm:flex-row sm:items-end">
          <p className="font-mono text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            <span className="text-muted">{brand.codePrefix}</span>
            <span>{brand.codeName}</span>
          </p>

          <div className="text-left sm:text-right">
            <p className="text-xs text-muted">{brand.title}</p>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                contact.email
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block font-mono text-xs text-ink transition-colors hover:text-accent"
            >
              {contact.email}
            </a>
          </div>
        </div>

        {/* 4-Column Metadata Grid */}
        <div className="grid grid-cols-1 gap-8 py-12 font-mono text-xs sm:grid-cols-2 md:grid-cols-4">
          <div>
            <ul className="space-y-2.5 text-ink">
              <li>
                <a href="#work" className="hover:text-accent">
                  Work
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-accent">
                  Skills
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-accent">
                  Experience
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-accent">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-accent">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <ul className="space-y-2.5 text-ink">
              <li>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-accent"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={12} />
                </a>
              </li>
              <li>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-accent"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={12} />
                </a>
              </li>
              <li>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                    contact.email
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent"
                >
                  Email
                </a>
              </li>
              <li>
                <a href={contact.phoneHref} className="hover:text-accent">
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={hero.secondaryCta.href}
                  download={hero.secondaryCta.downloadName}
                  className="hover:text-accent"
                >
                  Resume PDF
                </a>
              </li>
            </ul>
          </div>

          <div>
            <ul className="space-y-2 text-muted">
              <li className="flex items-center gap-2 text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span>{contact.location}</span>
              </li>
              <li>{istTime}</li>
              <li>Target: {brand.targetLocation}</li>
            </ul>
          </div>

          <div>
            <ul className="space-y-2 text-muted">
              <li className="text-ink">{brand.fullName}</li>
              <li>CS Diploma (Final Year)</li>
              <li>Founder · LocalConnect</li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-line pt-6 font-mono text-[11px] text-muted">
          <span>&copy; {footer.copyrightYear} {brand.fullName}</span>
        </div>
      </div>
    </footer>
  );
}
