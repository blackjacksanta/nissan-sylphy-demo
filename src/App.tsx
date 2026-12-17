import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  PAINT_OPTIONS,
  PaintOption,
  STORY_CHAPTERS,
  WHEEL_OPTIONS,
  WheelOption,
} from './data/sylphyData';
import { scrollState } from './state/scrollState';
import { SceneStage } from './components/three/SceneStage';
import { MinimalNav } from './components/ui/MinimalNav';
import { PerformanceSpecs } from './components/sections/PerformanceSpecs';
import { ReservationSection } from './components/sections/ReservationSection';

gsap.registerPlugin(ScrollTrigger);

function computeTimelineValues(progress: number) {
  const chapterIndex = Math.min(
    STORY_CHAPTERS.length - 1,
    Math.floor(progress * STORY_CHAPTERS.length)
  );

  // Explode factor: ramps up in Ch 03 (0.25->0.375), holds in Ch 04-05, ramps down in Ch 06
  let explode = 0;
  if (progress >= 0.23 && progress < 0.36) {
    explode = (progress - 0.23) / 0.13;
  } else if (progress >= 0.36 && progress < 0.52) {
    explode = 1;
  } else if (progress >= 0.52 && progress < 0.62) {
    explode = 1 - ((progress - 0.52) / 0.10) * 0.25;
  } else if (progress >= 0.62 && progress < 0.72) {
    explode = 0.75 * (1 - (progress - 0.62) / 0.10);
  }

  // Airflow streamlines: active in Ch 06 (0.625 -> 0.75)
  let airflow = 0;
  if (progress >= 0.60 && progress < 0.65) {
    airflow = (progress - 0.60) / 0.05;
  } else if (progress >= 0.65 && progress < 0.76) {
    airflow = 1;
  } else if (progress >= 0.76 && progress < 0.81) {
    airflow = 1 - (progress - 0.76) / 0.05;
  }

  return {
    chapterIndex,
    explode: Math.max(0, Math.min(1, explode)),
    airflow: Math.max(0, Math.min(1, airflow)),
  };
}

export function App() {
  const stageRef = useRef<HTMLDivElement>(null);
  const heroTypeRef = useRef<HTMLDivElement>(null);

  const [chapterIndex, setChapterIndex] = useState(0);
  const [selectedPaint, setSelectedPaint] = useState<PaintOption>(PAINT_OPTIONS[0]);
  const [selectedWheel, setSelectedWheel] = useState<WheelOption>(WHEEL_OPTIONS[0]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      scrollState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollState.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  useEffect(() => {
    const triggerEl = stageRef.current;
    if (!triggerEl) return;

    const st = ScrollTrigger.create({
      trigger: triggerEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.1,
      onUpdate: (self) => {
        const p = self.progress;
        scrollState.progress = p;
        const { chapterIndex: nextChapter, explode, airflow } = computeTimelineValues(p);
        scrollState.chapterIndex = nextChapter;
        scrollState.explode = explode;
        scrollState.airflow = airflow;

        setChapterIndex((prev) => (prev !== nextChapter ? nextChapter : prev));

        if (heroTypeRef.current) {
          const heroOpacity = Math.max(0, 1 - p * 8.5);
          heroTypeRef.current.style.opacity = String(heroOpacity);
          heroTypeRef.current.style.transform = `translate3d(0, ${-p * 140}px, 0)`;
        }
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  const activeChapter = STORY_CHAPTERS[chapterIndex] ?? STORY_CHAPTERS[0];
  const showAnnotations = chapterIndex === 3;
  const showConfiguratorDock = chapterIndex === 7;
  const isHero = chapterIndex === 0;

  const scrollToReserve = () => {
    const el = document.getElementById('reserve');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top">
      <MinimalNav chapterIndex={chapterIndex} onReserveClick={scrollToReserve} />

      {/* Pinned 8-Chapter WebGL Storytelling Stage */}
      <div ref={stageRef} className="stage-wrapper">
        <div className="stage-sticky">
          {/* Enormous Editorial Typography partially behind the 3D Nissan Sylphy */}
          <div ref={heroTypeRef} className="hero-backdrop-type">
            <div className="hero-backdrop-line">DRIVE</div>
            <div className="hero-backdrop-line">ELEGANCE</div>
          </div>

          {/* Full-screen WebGL Scene */}
          <div className="canvas-layer">
            <SceneStage
              paint={selectedPaint}
              wheel={selectedWheel}
              showAnnotations={showAnnotations}
            />
          </div>

          {/* HUD Storytelling Overlay */}
          <div className="hud-layer">
            {isHero ? (
              <div className="hero-footer-bar">
                <div className="hero-tagline">
                  <div className="hero-kicker">Nissan Sylphy (B17) · Pearl White Edition</div>
                  <div className="hero-lead">
                    Aerodynamic precision sculpted in obsidian shadow.
                  </div>
                </div>
                <div className="scroll-cue">
                  <span>Scroll to Explore</span>
                  <div className="scroll-cue-line" />
                </div>
              </div>
            ) : (
              <div className="chapter-hud">
                <div className="chapter-index-row">
                  <span className="chapter-num">{activeChapter.index}</span>
                  <span className="chapter-rule" />
                  <span className="chapter-sub">{activeChapter.subtitle}</span>
                </div>
                <h2 className="chapter-title">{activeChapter.title}</h2>
                <p className="chapter-desc">{activeChapter.description}</p>
              </div>
            )}

            {/* Right-edge Chapter Progress Rail */}
            <div className="progress-rail">
              {STORY_CHAPTERS.map((ch, idx) => (
                <div key={ch.id} className="rail-dot-wrap">
                  <span className={`rail-label ${idx === chapterIndex ? 'active' : ''}`}>
                    {ch.index}
                  </span>
                  <div className={`rail-tick ${idx === chapterIndex ? 'active' : ''}`} />
                </div>
              ))}
            </div>

            {/* Chapter 08 Inline 3D Paint & Wheel Configurator Dock */}
            {showConfiguratorDock && (
              <div className="config-dock">
                <div className="config-dock-header">
                  <span className="config-dock-title">Studio Finish</span>
                  <span className="config-dock-code">{selectedPaint.code}</span>
                </div>

                <div className="swatch-row">
                  {PAINT_OPTIONS.map((paint) => (
                    <button
                      key={paint.id}
                      type="button"
                      aria-label={paint.name}
                      className={`swatch-btn ${paint.id === selectedPaint.id ? 'active' : ''}`}
                      style={{ backgroundColor: paint.hex }}
                      onClick={() => setSelectedPaint(paint)}
                    />
                  ))}
                </div>

                <div className="config-dock-header" style={{ marginTop: '6px' }}>
                  <span className="config-dock-title">Alloy Wheels</span>
                  <span className="config-dock-code">{selectedWheel.size}</span>
                </div>

                <div className="wheel-list">
                  {WHEEL_OPTIONS.map((wheel) => (
                    <button
                      key={wheel.id}
                      type="button"
                      className={`wheel-item ${wheel.id === selectedWheel.id ? 'active' : ''}`}
                      onClick={() => setSelectedWheel(wheel)}
                    >
                      <span>{wheel.name}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px' }}>
                        {wheel.finish}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Animated Technical Specifications & Performance Counters */}
      <PerformanceSpecs />

      {/* Minimalist Reservation & Configuration Interface + Summary Drawer */}
      <ReservationSection
        selectedPaint={selectedPaint}
        onSelectPaint={setSelectedPaint}
        selectedWheel={selectedWheel}
        onSelectWheel={setSelectedWheel}
        drawerOpen={drawerOpen}
        setDrawerOpen={setDrawerOpen}
      />
    </div>
  );
}

export default App;
