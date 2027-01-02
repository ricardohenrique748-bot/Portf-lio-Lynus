/* ============================================================
   LYNUS TECH — App root
   ============================================================ */
const { Nav, Hero, Features, Diagnostico, ServicosGrid, Vantagens, Sobre, Processo, Faq, CTASection, Footer, Cursor, PageLoader, ThreeBackground } = window.LynusSections;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "azul",
  "heroLayout": "centered",
  "background": "glow",
  "dashDensity": "command"
}/*EDITMODE-END*/;

function App() {
  const t = TWEAK_DEFAULTS;

  useEffect(() => { window.LYNUS.applyAccent(t.accent); }, [t.accent]);
  useEffect(() => { document.body.setAttribute("data-bg", t.background); }, [t.background]);

  /* GSAP animations. O texto do herói não começa invisível: isso atrasava o LCP. */
  useEffect(() => {
    let cancelled = false;

    const run = () => {
      if (cancelled || !window.gsap) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

      const D = 0.2;
      gsap.fromTo('.hero-badge',      { y: 16 }, { y: 0, duration: 0.6, ease: 'power3.out', delay: D });
      gsap.fromTo('.hero-title span', { y: 18 }, { y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', delay: D });
      gsap.fromTo('.hero-sub',        { y: 14 }, { y: 0, duration: 0.55, ease: 'power2.out', delay: D + 0.08 });
      gsap.fromTo('.hero-cta',        { y: 12 }, { y: 0, duration: 0.5, ease: 'power2.out', delay: D + 0.12 });
      gsap.fromTo('.hero-note',       { y: 10 }, { y: 0, duration: 0.45, ease: 'power2.out', delay: D + 0.16 });
      gsap.fromTo('.trust',           { y: 10 }, { y: 0, duration: 0.45, ease: 'power2.out', delay: D + 0.2 });

      if (!window.ScrollTrigger) return;

      gsap.utils.toArray('.reveal').forEach(el => {
        if (el.classList.contains('hero-copy')) return;
        gsap.fromTo(el, { y: 52, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.95, ease: 'power3.out', immediateRender: false,
            scrollTrigger: { trigger: el, start: 'top 87%', once: true } });
      });

      gsap.fromTo('.bento-card', { y: 44, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, ease: 'power2.out', immediateRender: false,
          scrollTrigger: { trigger: '.dores-grid', start: 'top 82%', once: true } });

      gsap.to('.bg-layer .glow',   { y: 180, ease: 'none', scrollTrigger: { scrub: 2 } });
      gsap.to('.bg-layer .glow-2', { y: -100, ease: 'none', scrollTrigger: { scrub: 3 } });
    };

    if (window.gsap) run();
    else window.addEventListener('gsap-ready', run, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener('gsap-ready', run);
    };
  }, []);

  /* 3D card tilt */
  useEffect(() => {
    const cleanup = [];
    document.querySelectorAll('.bento-card, .cta-box').forEach(card => {
      const onMove = (e) => {
        const r = card.getBoundingClientRect();
        const rx = -((e.clientY - r.top)  / r.height - 0.5) * 14;
        const ry =  ((e.clientX - r.left) / r.width  - 0.5) * 14;
        card.style.transition = 'transform 0.08s ease';
        card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(8px)`;
      };
      const onLeave = () => {
        card.style.transition = 'transform 0.6s cubic-bezier(.2,.8,.2,1)';
        card.style.transform = '';
      };
      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
      cleanup.push(() => { card.removeEventListener('mousemove', onMove); card.removeEventListener('mouseleave', onLeave); });
    });
    return () => cleanup.forEach(f => f());
  }, []);

  /* Magnetic buttons */
  useEffect(() => {
    const cleanup = [];
    document.querySelectorAll('.btn').forEach(btn => {
      const onMove = (e) => {
        const r = btn.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width  - 0.5) * 20;
        const y = ((e.clientY - r.top)  / r.height - 0.5) * 14;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      };
      const onLeave = () => { btn.style.transform = ''; };
      btn.addEventListener('mousemove', onMove);
      btn.addEventListener('mouseleave', onLeave);
      cleanup.push(() => { btn.removeEventListener('mousemove', onMove); btn.removeEventListener('mouseleave', onLeave); });
    });
    return () => cleanup.forEach(f => f());
  }, []);

  const heroLayout = t.heroLayout === "split" ? "split" : "centered";

  return (
    <>
      <PageLoader />
      <Cursor />
      <ThreeBackground />

      <div className="bg-layer" aria-hidden="true">
        <div className="glow"></div>
        <div className="glow-2"></div>
        <div className="grid"></div>
      </div>

      <Nav />
      <main>
        <Hero layout={heroLayout} />
        <Features />
        <Diagnostico />
        <ServicosGrid id="servicos" dados={window.LYNUS.SERVICOS} />
        <ServicosGrid id="sistemas" dados={window.LYNUS.SOLUCOES} />
        <Vantagens />
        <Sobre />
        <Processo />
        <Faq />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}

ReactDOM.hydrateRoot(document.getElementById("root"), <App />);
