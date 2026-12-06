import { useLang } from '@/src/hooks/useLanguage';
import { dictionary } from '@/src/i18n/dictionary';
import { PROFILE_CONFIG, DUMMY_DEV_TOOLS, DUMMY_CREATIVE_TOOLS } from '@/src/data/profile';
import { Reveal } from '@/src/hooks/useReveal';
import { SplitText } from '@/src/components/ui/SplitText';
import { motion } from 'motion/react';
import {
  Code2,
  Palette,
  Terminal,
  Shield,
  Cpu,
  Layers,
  Server,
  Sparkles,
  Figma,
  Video,
  Scissors,
  Music,
  Image,
} from 'lucide-react';

/* ─── icon map for tools ─── */
const ICON_MAP: Record<string, React.FC<React.SVGProps<SVGSVGElement>>> = {
  code: Code2,
  palette: Palette,
  terminal: Terminal,
  shield: Shield,
  cpu: Cpu,
  layers: Layers,
  server: Server,
  sparkles: Sparkles,
  figma: Figma,
  video: Video,
  scissors: Scissors,
  music: Music,
  image: Image,
};

export default function AboutSection() {
  const { lang } = useLang();
  const t = dictionary[lang];

  return (
    <section
      id="about"
      className="relative overflow-hidden py-28 md:py-36"
      style={{ backgroundColor: '#F7F2EA' }}
    >
      {/* subtle grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(#0F1D3A 1px, transparent 1px), linear-gradient(90deg, #0F1D3A 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        {/* ─── section label ─── */}
        <Reveal direction="left">
          <div className="mb-16 flex items-center gap-4">
            <span
              className="text-sm tracking-widest uppercase opacity-60"
              style={{ fontFamily: 'JetBrains Mono, monospace', color: '#0F1D3A' }}
            >
              01
            </span>
            <span
              className="h-px flex-1 max-w-16"
              style={{ backgroundColor: '#0F1D3A', opacity: 0.2 }}
            />
            <span
              className="text-sm tracking-widest uppercase opacity-60"
              style={{ fontFamily: 'Inter Tight, sans-serif', color: '#0F1D3A' }}
            >
              {t.about.label}
            </span>
          </div>
        </Reveal>

        {/* ─── headline ─── */}
        <Reveal direction="bottom">
          <h2
            className="mb-6 max-w-3xl text-4xl leading-tight md:text-5xl lg:text-6xl"
            style={{ fontFamily: 'Instrument Serif, serif', color: '#0F1D3A' }}
          >
            <SplitText text={t.about.headline} />
          </h2>
        </Reveal>

        {/* ─── subheading accent ─── */}
        <Reveal direction="bottom">
          <p
            className="mb-4 max-w-xl text-lg italic opacity-70"
            style={{ fontFamily: 'Caveat, cursive', color: '#0F1D3A', fontSize: '1.35rem' }}
          >
            {t.about.subheadline}
          </p>
        </Reveal>

        {/* ─── bio paragraph ─── */}
        <Reveal direction="bottom">
          <p
            className="mb-20 max-w-2xl text-base leading-relaxed opacity-70 md:text-lg"
            style={{ fontFamily: 'Inter Tight, sans-serif', color: '#0F1D3A' }}
          >
            {PROFILE_CONFIG.bio[lang]}
          </p>
        </Reveal>

        {/* ─── toolkit heading ─── */}
        <Reveal direction="left">
          <div className="mb-10 flex items-center gap-4">
            <span
              className="text-xs tracking-widest uppercase opacity-50"
              style={{ fontFamily: 'JetBrains Mono, monospace', color: '#0F1D3A' }}
            >
              {t.about.toolkitLabel}
            </span>
            <span
              className="h-px flex-1"
              style={{ backgroundColor: '#0F1D3A', opacity: 0.1 }}
            />
          </div>
        </Reveal>

        {/* ─── dev tools ─── */}
        <div className="mb-6">
          <Reveal direction="bottom">
            <p
              className="mb-4 text-xs font-medium tracking-widest uppercase opacity-40"
              style={{ fontFamily: 'JetBrains Mono, monospace', color: '#0F1D3A' }}
            >
              {t.about.devToolsLabel}
            </p>
          </Reveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DUMMY_DEV_TOOLS.map((tool, i) => {
              const Icon = ICON_MAP[tool.iconType] || Code2;
              return (
                <Reveal key={tool.id} direction="bottom">
                  <motion.div
                    className="group relative flex flex-col gap-3 rounded-2xl border p-5"
                    style={{
                      borderColor: 'rgba(15,29,58,0.08)',
                      backgroundColor: 'rgba(255,255,255,0.5)',
                    }}
                    whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(15,29,58,0.08)' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  >
                    {/* accent bar */}
                    <div
                      className="absolute left-0 top-0 h-1 w-10 rounded-tl-2xl rounded-br-md"
                      style={{ backgroundColor: tool.color }}
                    />
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-9 w-9 items-center justify-center rounded-lg"
                        style={{ backgroundColor: `${tool.color}18` }}
                      >
                        <Icon size={18} style={{ color: tool.color }} />
                      </div>
                      <span
                        className="text-sm font-semibold"
                        style={{ fontFamily: 'Inter Tight, sans-serif', color: '#0F1D3A' }}
                      >
                        {tool.name}
                      </span>
                    </div>
                    <p
                      className="text-xs leading-relaxed opacity-55"
                      style={{ fontFamily: 'Inter Tight, sans-serif', color: '#0F1D3A' }}
                    >
                      {tool.usageDescription[lang]}
                    </p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* ─── creative tools ─── */}
        <div className="mt-10">
          <Reveal direction="bottom">
            <p
              className="mb-4 text-xs font-medium tracking-widest uppercase opacity-40"
              style={{ fontFamily: 'JetBrains Mono, monospace', color: '#0F1D3A' }}
            >
              {t.about.creativeToolsLabel}
            </p>
          </Reveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DUMMY_CREATIVE_TOOLS.map((tool) => {
              const Icon = ICON_MAP[tool.iconType] || Palette;
              return (
                <Reveal key={tool.id} direction="bottom">
                  <motion.div
                    className="group relative flex flex-col gap-3 rounded-2xl border p-5"
                    style={{
                      borderColor: 'rgba(15,29,58,0.08)',
                      backgroundColor: 'rgba(255,255,255,0.5)',
                    }}
                    whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(15,29,58,0.08)' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  >
                    <div
                      className="absolute left-0 top-0 h-1 w-10 rounded-tl-2xl rounded-br-md"
                      style={{ backgroundColor: tool.color }}
                    />
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-9 w-9 items-center justify-center rounded-lg"
                        style={{ backgroundColor: `${tool.color}18` }}
                      >
                        <Icon size={18} style={{ color: tool.color }} />
                      </div>
                      <span
                        className="text-sm font-semibold"
                        style={{ fontFamily: 'Inter Tight, sans-serif', color: '#0F1D3A' }}
                      >
                        {tool.name}
                      </span>
                    </div>
                    <p
                      className="text-xs leading-relaxed opacity-55"
                      style={{ fontFamily: 'Inter Tight, sans-serif', color: '#0F1D3A' }}
                    >
                      {tool.usageDescription[lang]}
                    </p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* ─── handwritten note ─── */}
        <Reveal direction="bottom">
          <p
            className="mt-16 text-center text-xl opacity-40"
            style={{ fontFamily: 'Caveat, cursive', color: '#0F1D3A' }}
          >
            {PROFILE_CONFIG.handwrittenNotes.figuringOut[lang]}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
