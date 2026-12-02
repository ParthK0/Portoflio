import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Copy,
  Check,
  ArrowUp,
  FileText,
  ExternalLink,
  ArrowUpRight,
  Download,
  Code2,
  ShieldCheck,
  X
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { sound } from '../utils/audio';

export const Footer: React.FC = () => {
  const { currentTheme } = useTheme();
  const accentColor = currentTheme.primary || '#9D6BEE';
  const location = useLocation();
  const isContactPage = location.pathname === '/contact';

  const footerRef = useRef<HTMLElement>(null);
  const curvePathRef = useRef<SVGPathElement>(null);
  const rimPathRef = useRef<SVGPathElement>(null);

  const [copied, setCopied] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  useEffect(() => {
    if (!privacyOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPrivacyOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [privacyOpen]);

  const handleCopyEmail = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(PERSONAL_INFO.email).then(() => {
      setCopied(true);
      sound.playClick(850, 0.04);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const scrollToTop = () => {
    sound.playBlip(750, 0.02);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Dynamic Animated Concave Curve Parallax on Scroll
  useEffect(() => {
    if (isContactPage) return;

    let animId: number;

    const updateCurve = () => {
      if (!footerRef.current) return;
      const rect = footerRef.current.getBoundingClientRect();
      const H = window.innerHeight;
      const p = clamp((H - rect.top) / (H * 0.8), 0, 1);

      const depth = lerp(30, 75, p);
      const controlY = depth * 2;
      const pathD = `M 0 0 Q 720 ${controlY.toFixed(1)} 1440 0 L 1440 80 L 0 80 Z`;
      const rimD = `M 0 0 Q 720 ${controlY.toFixed(1)} 1440 0`;

      if (curvePathRef.current) {
        curvePathRef.current.setAttribute('d', pathD);
      }
      if (rimPathRef.current) {
        rimPathRef.current.setAttribute('d', rimD);
        rimPathRef.current.style.opacity = `${lerp(0.3, 0.8, p)}`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(animId);
      animId = requestAnimationFrame(updateCurve);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    updateCurve();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isContactPage]);

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="relative w-full bg-[#0a0a0c] text-white z-30 flex flex-col overflow-hidden"
    >
      {/* Animated Concave Scoop Transition (On non-contact pages) */}
      {!isContactPage && (
        <div className="relative w-full overflow-hidden leading-none -mb-[1px] bg-[#111111] shrink-0">
          <svg
            viewBox="0 0 1440 80"
            className="w-full h-[28px] sm:h-[40px] md:h-[50px] block transition-all duration-300"
            preserveAspectRatio="none"
          >
            <path
              ref={curvePathRef}
              d="M 0 0 Q 720 80 1440 0 L 1440 80 L 0 80 Z"
              fill="#0a0a0c"
            />
            <path
              ref={rimPathRef}
              d="M 0 0 Q 720 80 1440 0"
              fill="none"
              stroke={accentColor}
              strokeWidth="2.5"
              className="transition-opacity duration-300"
              style={{ opacity: 0.6 }}
            />
          </svg>
        </div>
      )}

      {/* Subtle Ambient Radial Glow */}
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 w-[min(90vw,850px)] h-[300px] pointer-events-none opacity-15 blur-[140px] transition-colors duration-500"
        style={{ backgroundColor: accentColor }}
      />

      {/* Compact CTA & Direct Contact Strip (Full form lives on /contact) */}
      {!isContactPage && (
        <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 py-10 sm:py-14 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: CTA & Resume */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#161616] border border-[#2a2a2a] text-xs font-medium text-[#A87BF5]">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
                <span>Open for Opportunities</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FFFFFF] tracking-tight font-headline">
                Let's Build Something Reliable
              </h2>

              <p className="text-[#A0A0A0] text-sm sm:text-base max-w-xl leading-relaxed">
                Reach out for software engineering roles, full-stack systems, or AI architecture collaborations.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/contact"
                  onClick={() => sound.playClick(650, 0.04)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs tracking-wider uppercase text-[#0a0a0a] transition-all hover:opacity-90 shadow-lg"
                  style={{ backgroundColor: accentColor }}
                >
                  <span>Send a Message</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <a
                  href={PERSONAL_INFO.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick(600, 0.04)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-black font-semibold text-xs tracking-wider uppercase hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Resume</span>
                </a>

                <a
                  href={PERSONAL_INFO.resume}
                  download="Parth_Khowal_Resume_Standard.pdf"
                  onClick={() => sound.playClick(750, 0.04)}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#141414] hover:bg-[#1f1f1f] border border-white/10 hover:border-white/30 text-white text-xs font-medium transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" style={{ color: accentColor }} />
                  <span>PDF</span>
                </a>
              </div>
            </div>

            {/* Right: Direct Channels */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Email + Copy */}
              <div className="sm:col-span-2 flex items-stretch gap-2">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex-1 flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#111111] border border-white/[0.08] hover:border-white/20 transition-all group min-w-0"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
                  >
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-medium text-[#888888]">Email</div>
                    <div className="text-sm font-semibold text-white group-hover:underline truncate">
                      {PERSONAL_INFO.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3.5 rounded-2xl bg-[#111111] hover:bg-white/[0.06] border border-white/[0.08] hover:border-white/20 transition-all text-xs flex flex-col items-center justify-center gap-1 shrink-0 cursor-pointer min-w-[60px]"
                  title="Copy Email"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400 font-bold text-[10px]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-white/60" />
                      <span className="text-[10px] text-white/60 font-medium">Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#111111] border border-white/[0.08] hover:border-white/20 transition-all group"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
                >
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-[#888888]">Phone / WhatsApp</div>
                  <div className="text-sm font-semibold text-white group-hover:underline truncate">
                    {PERSONAL_INFO.phone}
                  </div>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#111111] border border-white/[0.08] hover:border-white/20 transition-all group"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
                >
                  <Github className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-medium text-[#888888]">GitHub</div>
                  <div className="text-sm font-semibold text-white group-hover:underline truncate">
                    @{PERSONAL_INFO.githubUsername}
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-white/30 group-hover:text-white/60 shrink-0" />
              </a>

              <a
                href={PERSONAL_INFO.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#111111] border border-white/[0.08] hover:border-white/20 transition-all group"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
                >
                  <Code2 className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-medium text-[#888888]">LeetCode</div>
                  <div className="text-sm font-semibold text-white group-hover:underline truncate">
                    @{PERSONAL_INFO.leetcodeUsername}
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-white/30 group-hover:text-white/60 shrink-0" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#111111] border border-white/[0.08] hover:border-white/20 transition-all group"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
                >
                  <Linkedin className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-medium text-[#888888]">LinkedIn</div>
                  <div className="text-sm font-semibold text-white group-hover:underline truncate">
                    Parth Khowal
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-white/30 group-hover:text-white/60 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation & Copyright Strip */}
      <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="py-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-[#888888] shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
            <span>
              © {new Date().getFullYear()} <strong className="text-white font-medium">{PERSONAL_INFO.name}</strong>. Built with React &amp; Tailwind CSS.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 font-medium">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <Link to="/work" className="hover:text-white transition-colors">Work</Link>
            <Link to="/about" className="hover:text-white transition-colors">About</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
            <button
              type="button"
              onClick={() => {
                sound.playBlip(680, 0.03);
                setPrivacyOpen(true);
              }}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 hover:text-white transition-colors cursor-pointer flex items-center gap-1 border border-white/10 text-[10px]"
              title="Back to Top"
            >
              <ArrowUp className="w-3 h-3" />
              <span>TOP</span>
            </button>
          </div>
        </div>
      </div>

      {/* Privacy Notice Modal */}
      {privacyOpen && (
        <div
          onClick={() => setPrivacyOpen(false)}
          className="fixed inset-0 z-[99990] bg-[#101010]/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-modal-title"
            className="max-w-md w-full p-6 rounded-2xl bg-[#161616] border border-[#262626] shadow-2xl space-y-4 font-mono text-xs text-[#AAAAAA]"
          >
            <div className="flex items-center justify-between text-[#EEECE6] pb-2 border-b border-[#262626]">
              <div id="privacy-modal-title" className="flex items-center gap-2 font-bold uppercase">
                <ShieldCheck className="w-4 h-4" style={{ color: accentColor }} />
                <span>Privacy Notice</span>
              </div>
              <button
                type="button"
                aria-label="Close privacy notice"
                onClick={() => setPrivacyOpen(false)}
                className="p-1 hover:text-[#FFFFFF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="leading-relaxed">
              This portfolio operates strictly without third-party ad trackers, third-party cookies, or invasive telemetry. All interactions and 3D simulations run 100% locally on your device hardware at 60 FPS.
            </p>
            <div className="pt-2 text-right">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="px-4 py-1.5 rounded-full text-[#101010] font-bold cursor-pointer"
                style={{ backgroundColor: accentColor }}
              >
                ACKNOWLEDGE
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
