'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import {
  ExternalLink,
  Smartphone,
  Monitor,
  Sparkles,
  MessageSquarePlus,
  Download,
  GripHorizontal,
  RotateCcw,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';

interface DemoItem {
  id: string;
  title: string;
  subtitle: string;
  type: 'web' | 'mobile';
  description: string;
  image: string;
  liveEmbedUrl?: string;
  tags: string[];
  actionUrl: string;
  actionLabel: string;
  metaInfo: string;
}

const DEMO_ITEMS: DemoItem[] = [
  {
    id: 'demo-1',
    title: 'Arlyn Dashboard UI',
    subtitle: 'Interactive Admin & Workspace Template',
    type: 'web',
    description:
      'Prototipe dashboard modern dengan navigasi sidebar dinamis (icon-to-full), simulasi autentikasi login dengan auto-logout session timeout, serta transisi antarmuka yang responsif. Coba klik langsung di kotak sebelah!',
    image: 'assets/images/demos/dashboard.jpg',
    liveEmbedUrl: 'https://arlynarta-dashboard.vercel.app/',
    tags: ['Next.js', 'Tailwind CSS', 'TypeScript', 'Lucide Icons'],
    actionUrl: 'https://arlynarta-dashboard.vercel.app/',
    actionLabel: 'Open Fullscreen',
    metaInfo: 'arlynarta-dashboard.vercel.app',
  },
  {
    id: 'demo-2',
    title: 'Arta Store',
    subtitle: 'Minimalist E-Commerce Demo (In Development)',
    type: 'web',
    description:
      'Konsep storefront e-commerce modern dengan tema monokrom editorial, komponen layout modular, dan interaksi tampilan produk. Saat ini masih dalam tahap pengembangan.',
    image: 'assets/images/demos/dashboard.jpg', // Ganti nanti dengan screenshot arta-store jika sudah siap
    liveEmbedUrl: 'https://arta-store.vercel.app/',
    tags: ['Next.js', 'Tailwind CSS', 'TypeScript', 'Framer Motion'],
    actionUrl: 'https://arta-store.vercel.app/',
    actionLabel: 'Preview (In Dev)',
    metaInfo: 'arta-store.vercel.app • In Development',
  },
];

export default function DemoShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffsetY, setDragOffsetY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);

  const startYRef = useRef<number | null>(null);
  const hasDraggedRef = useRef(false);

  const total = DEMO_ITEMS.length;
  const activeDemo = DEMO_ITEMS[activeIndex];

  const handleNext = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const getRelativeOffset = (index: number) => {
    if (total <= 1) return 0;
    let diff = index - activeIndex;
    if (diff > Math.floor(total / 2)) diff -= total;
    if (diff < -Math.floor(total / 2)) diff += total;
    return diff;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (total <= 1) return;
    if ((e.target as HTMLElement).closest('a, button, iframe, [data-inactive-card="true"]')) return;
    startYRef.current = e.clientY;
    hasDraggedRef.current = false;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || startYRef.current === null) return;
    const deltaY = e.clientY - startYRef.current;
    if (Math.abs(deltaY) > 6) {
      hasDraggedRef.current = true;
    }
    const clampedDelta = Math.max(-110, Math.min(110, deltaY));
    setDragOffsetY(clampedDelta);
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (dragOffsetY < -45) {
      handleNext();
    } else if (dragOffsetY > 45) {
      handlePrev();
    }

    setIsDragging(false);
    setDragOffsetY(0);
    startYRef.current = null;
  };

  const whatsappRequestUrl = `https://wa.me/6285156505620?text=${encodeURIComponent(
    `Halo Arlyn, saya habis coba Sandbox Demo (${activeDemo.title}) di portofolio dan tertarik untuk diskusi / request demo kustom.`
  )}`;

  const formatNum = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="demos"
      className="py-24 bg-white text-slate-900 px-6 sm:px-8 border-t border-b border-slate-100 overflow-hidden"
    >
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-mono text-xs font-semibold tracking-wider uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Lab</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
              Live Demos &amp; App Prototypes
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-slate-600 max-w-md text-sm sm:text-base md:text-right">
            Uji coba langsung prototipe dashboard, antarmuka e-commerce, hingga aplikasi mobile secara interaktif di sini.
          </p>
        </div>

        {/* Main Vertical Stack Showcase */}
        <div className="rounded-3xl border border-slate-200/90 bg-slate-50/70 p-6 sm:p-10 lg:p-12 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* KOLOM KIRI (5 Kolom) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div
                key={activeDemo.id}
                className="animate-[fadeSlideUp_0.45s_cubic-bezier(0.22,1,0.36,1)]"
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-mono font-semibold text-slate-700 shadow-2xs">
                    {activeDemo.type === 'mobile' ? (
                      <>
                        <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Mobile APK</span>
                      </>
                    ) : (
                      <>
                        <Monitor className="w-3.5 h-3.5 text-blue-600" />
                        <span>Interactive Sandbox</span>
                      </>
                    )}
                  </span>
                </div>

                <h3 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-none">
                  {activeDemo.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base font-semibold text-blue-600">
                  {activeDemo.subtitle}
                </p>

                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activeDemo.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {activeDemo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-white border border-slate-200/80 text-slate-600 text-xs font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-slate-200/80">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={activeDemo.actionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-md shadow-blue-600/20 transition"
                  >
                    {activeDemo.type === 'mobile' ? (
                      <Download className="w-4 h-4" />
                    ) : (
                      <ExternalLink className="w-4 h-4" />
                    )}
                    <span>{activeDemo.actionLabel}</span>
                  </a>

                  <a
                    href={whatsappRequestUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold transition"
                  >
                    <MessageSquarePlus className="w-4 h-4 text-blue-600" />
                    <span>Request Custom Demo</span>
                  </a>
                </div>

                {/* Indikator Angka + Tombol Arrow Atas/Bawah */}
                {total > 1 && (
                  <div className="mt-5 flex items-center gap-3">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Demo sebelumnya"
                        className="p-1 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition cursor-pointer"
                      >
                        <ChevronUp className="w-4 h-4" />
                      </button>
                      <span className="px-2 text-xs font-mono font-bold text-slate-700 tabular-nums select-none">
                        {formatNum(activeIndex + 1)}{' '}
                        <span className="text-slate-400 font-normal">/ {formatNum(total)}</span>
                      </span>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Demo berikutnya"
                        className="p-1 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition cursor-pointer"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="text-xs text-slate-400 hidden sm:inline">
                      atau klik kartu blur / geser atas-bawah
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* KOLOM KANAN (7 Kolom) - Tanpa scroll wheel */}
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUpOrCancel}
              onPointerCancel={handlePointerUpOrCancel}
              className={`lg:col-span-7 relative flex items-center justify-center select-none py-6 ${
                total > 1
                  ? 'h-[500px] sm:h-[560px] lg:h-[600px] touch-none'
                  : 'h-[420px] sm:h-[470px] lg:h-[510px]'
              }`}
            >
              {DEMO_ITEMS.map((item, idx) => {
                const offset = getRelativeOffset(idx);
                const isActive = offset === 0;
                const isPrev = offset === -1;
                const isNext = offset === 1;
                const isVisible = isActive || isPrev || isNext;

                let basePercentY = 0;
                let scale = 0.75;
                let opacity = 0;
                let blurClass = 'blur-[4px]';
                let zIndex = 0;

                if (isActive) {
                  basePercentY = 0;
                  scale = 1;
                  opacity = 1;
                  blurClass = 'blur-0';
                  zIndex = 20;
                } else if (isPrev) {
                  basePercentY = -20;
                  scale = 0.88;
                  opacity = 0.55;
                  blurClass = 'blur-[4px]';
                  zIndex = 10;
                } else if (isNext) {
                  basePercentY = 20;
                  scale = 0.88;
                  opacity = 0.55;
                  blurClass = 'blur-[4px]';
                  zIndex = 10;
                }

                const liveDragPx = isActive ? dragOffsetY : dragOffsetY * 0.55;

                return (
                  <div
                    key={item.id}
                    data-inactive-card={!isActive && isVisible ? 'true' : undefined}
                    onClick={() => {
                      if (!isActive && isVisible) {
                        setActiveIndex(idx);
                      }
                    }}
                    style={{
                      transform: `translate3d(0, calc(${basePercentY}% + ${liveDragPx}px), 0) scale(${scale})`,
                      opacity,
                      zIndex,
                    }}
                    className={`absolute w-full h-[380px] sm:h-[430px] lg:h-[460px] rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/90 bg-white flex flex-col will-change-transform ${blurClass} ${
                      isDragging
                        ? 'transition-none'
                        : 'transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
                    } ${
                      isActive
                        ? 'shadow-[0_25px_50px_-12px_rgba(15,23,42,0.22)]'
                        : isVisible
                        ? 'shadow-md hover:opacity-80 hover:blur-[2px] cursor-pointer'
                        : 'pointer-events-none'
                    }`}
                  >
                    {/* Overlay penangkap klik khusus kartu belakang */}
                    {!isActive && isVisible && (
                      <div
                        data-inactive-card="true"
                        onClick={() => setActiveIndex(idx)}
                        className="absolute inset-0 z-30 cursor-pointer"
                        aria-label={`Tampilkan ${item.title}`}
                      />
                    )}

                    {/* Browser Window Top Bar */}
                    <div
                      className={`h-9 sm:h-10 px-3.5 bg-slate-900 text-slate-300 flex items-center justify-between gap-2 shrink-0 border-b border-slate-800 ${
                        total > 1 ? 'cursor-grab active:cursor-grabbing' : ''
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      </div>

                      <div className="flex-1 max-w-xs mx-2 px-2.5 py-0.5 rounded-md bg-slate-800/90 text-[10px] sm:text-[11px] font-mono text-slate-400 truncate text-center flex items-center justify-center gap-1.5">
                        {total > 1 && (
                          <GripHorizontal className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        )}
                        <span className="truncate">{item.metaInfo}</span>
                      </div>

                      <div className="flex items-center gap-1">
                        {isActive && item.liveEmbedUrl && (
                          <button
                            type="button"
                            onClick={() => setIframeKey((k) => k + 1)}
                            title="Muat ulang demo"
                            className="p-1 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <a
                          href={item.actionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          title="Buka di tab baru"
                          className="p-1 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    {/* Area Konten Utama */}
                    <div className="relative flex-1 w-full bg-slate-100 overflow-hidden">
                      {isActive && item.liveEmbedUrl ? (
                        <iframe
                          key={`${item.id}-${iframeKey}`}
                          src={item.liveEmbedUrl}
                          title={item.title}
                          loading="lazy"
                          className="w-[115%] h-[115%] origin-top-left scale-[0.87] border-0 bg-white"
                        />
                      ) : (
                        <>
                          <Image
                            src={`/${item.image}`}
                            alt={item.title}
                            fill
                            draggable={false}
                            sizes="(max-width: 1024px) 100vw, 55vw"
                            className="object-cover object-top pointer-events-none"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}