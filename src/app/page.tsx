"use client";

import { useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { title: "Kitchen Retouch", tag: "Real Estate / HDR" },
  { title: "Luxury Interior Grade", tag: "Color + Cleanup" },
  { title: "Brand Visual System", tag: "Design / Direction" },
  { title: "Product Composite", tag: "Lighting + Shadows" },
  { title: "Event Aftermovie", tag: "Edit / Color" },
  { title: "Portrait Retouch", tag: "Skin / Detail" },
];

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function MagneticButton({
  children,
  className,
  href,
  target,
  rel,
}: {
  children: React.ReactNode;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const strength = 18;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${x / strength}px, ${y / strength}px)`;
    };
    const onLeave = () => {
      el.style.transform = `translate(0px, 0px)`;
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const classes = cn(
    "relative rounded-full px-6 py-3 text-sm font-medium tracking-wide",
    "bg-white/10 text-white border border-[#0B1B3A]/50 backdrop-blur",
    "hover:bg-[#0B1B3A]/20 hover:border-[#0B1B3A]/70 transition will-change-transform",
    className
  );

  if (href) {
    return (
      <a
        ref={ref as any}
        href={href}
        target={target}
        rel={rel}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <button ref={ref as any} className={classes}>
      {children}
    </button>
  );
}

export default function Page() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const marqueeRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 140]);
  const glowY = useTransform(scrollYProgress, [0, 0.5], [0, 220]);

  const grain = useMemo(() => Array.from({ length: 90 }, (_, i) => i), []);

  useEffect(() => {
    if (heroRef.current) {
      gsap.to(heroRef.current, {
        y: 12,
        duration: 3.5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }

    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
      gsap.fromTo(
        el,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
          },
        }
      );
    });

    if (marqueeRef.current) {
      const tl = gsap.to(marqueeRef.current, {
        xPercent: -50,
        ease: "none",
        duration: 18,
        repeat: -1,
      });

      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const v = self.getVelocity();
          const s = Math.min(2.2, Math.max(0.9, 1 + v / 5000));
          tl.timeScale(s);
        },
      });
    }
  }, []);

  return (
    <main className="min-h-screen bg-[#07070B] text-white overflow-x-hidden">
      {/* Background gradients */}
      <div className="pointer-events-none fixed inset-0">
        <motion.div
          style={{ y: glowY }}
          className="absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full blur-[110px] opacity-40 bg-[#0B1B3A]/60"
        />
        <div className="absolute -top-56 -left-56 h-[520px] w-[520px] rounded-full blur-[110px] opacity-30 bg-[#0B1B3A]/35" />
        <div className="absolute -bottom-56 -right-56 h-[520px] w-[520px] rounded-full blur-[110px] opacity-30 bg-[#0B1B3A]/35" />
      </div>

      {/* Grain overlay */}
      <div className="pointer-events-none fixed inset-0 opacity-[0.08] mix-blend-overlay">
        <div className="absolute inset-0 grid grid-cols-10 gap-8 p-10">
          {grain.map((i) => (
            <span
              key={i}
              className="h-[2px] w-[2px] rounded-full bg-white/80"
              style={{
                transform: `translate(${(i * 37) % 200}px, ${(i * 53) % 240}px)`,
                opacity: ((i * 13) % 100) / 140,
              }}
            />
          ))}
        </div>
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur border-b border-[#0B1B3A]/40 bg-[#07070B]/40">
        <div className="mx-auto max-w-6xl px-6 py-1 flex items-center justify-between">
          {/* Logo ONLY (BIG) */}
          <div className="flex items-center">
            <a href="#" aria-label="Visuals.Jonty home" className="block">
              <Image
                src="/logo.png"
                alt="Visuals.Jonty logo"
                width={1400}
                height={350}
                className="h-14 w-auto object-contain md:h-16 lg:h-18"
                priority
              />
            </a>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.2em] opacity-80">
            <a className="hover:opacity-100 transition" href="#work">
              Work
            </a>
            <a className="hover:opacity-100 transition" href="#services">
              Services
            </a>
            <a className="hover:opacity-100 transition" href="#about">
              About
            </a>
            <a className="hover:opacity-100 transition" href="#contact">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <MagneticButton href="#contact" className="hidden sm:inline-flex">
              Get in touch
            </MagneticButton>
            <MagneticButton href="#contact" className="sm:hidden">
              Contact
            </MagneticButton>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-6 pt-6 pb-10 md:pt-10 md:pb-16">
          <motion.div style={{ y: heroY }} ref={heroRef}>
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="text-[42px] leading-[1.05] md:text-[78px] font-semibold tracking-tight"
            >
              Premium visuals,
              <span className="inline-block relative mx-3">
                <span className="relative z-10">refined</span>
                <span className="absolute inset-x-0 -bottom-2 h-3 rounded-full bg-[#0B1B3A]/40 blur-md" />
              </span>
              <br className="hidden md:block" />
              for modern brands.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
              className="mt-6 max-w-2xl text-base md:text-lg text-white/70 leading-relaxed"
            >
              High-end retouching, photography, design, and edits — built for
              teams that care about detail, consistency, and delivery.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
              className="mt-10 flex flex-wrap gap-3"
            >
              <MagneticButton
                href="#work"
                className="bg-[#0B1B3A] text-white hover:bg-[#0B1B3A]/90 border border-[#0B1B3A]/80"
              >
                View work
              </MagneticButton>
              <MagneticButton href="#contact">Request a quote</MagneticButton>

              <span className="ml-1 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/60">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0B1B3A]/80" />
                Colombo / Remote
              </span>
            </motion.div>

            {/* Hero “device” frame */}
            <div className="mt-14 grid md:grid-cols-12 gap-6">
              <div className="md:col-span-7 rounded-3xl border border-white/10 bg-white/5 overflow-hidden">
                <div className="p-5 border-b border-white/10 flex items-center justify-between">
                  <div className="text-xs uppercase tracking-[0.2em] text-white/70">
                    Featured
                  </div>
                  <div className="flex gap-1.5 opacity-70">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                  </div>
                </div>
                <div className="aspect-[16/10] relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent" />
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.2, delay: 0.15 }}
                    className="absolute inset-0 grid place-items-center"
                  >
                    <div className="text-center">
                      <div className="text-sm text-white/75">
                        Add your reel / showcase here
                      </div>
                      <div className="mt-2 text-xs uppercase tracking-[0.22em] text-white/45">
                        (video embed later)
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>

              <div
                id="services"
                className="md:col-span-5 rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <div className="text-xs uppercase tracking-[0.2em] text-white/70">
                  Services
                </div>
                <ul className="mt-4 space-y-3 text-white/75">
                  {[
                    "Retouching (interiors, product, portraits)",
                    "Photography (portraits, brands, property)",
                    "Design systems + social content",
                    "Video edits + reels (clean, cinematic)",
                  ].map((s) => (
                    <li key={s} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0B1B3A]/80" />
                      <span className="leading-relaxed">{s}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex gap-3">
                  <MagneticButton href="#contact" className="bg-white/10">
                    Pricing
                  </MagneticButton>
                  <MagneticButton
                    href="#contact"
                    className="bg-[#0B1B3A] text-white hover:bg-[#0B1B3A]/90 border border-[#0B1B3A]/80"
                  >
                    Enquire
                  </MagneticButton>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Marquee */}
        <div className="border-y border-[#0B1B3A]/35 bg-white/5 overflow-hidden">
          <div className="whitespace-nowrap py-4">
            <div ref={marqueeRef} className="inline-flex gap-10 pr-10">
              {Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className="text-xs uppercase tracking-[0.3em] text-white/70"
                >
                  Retouch • Photography • Design • Video •
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="mx-auto max-w-6xl px-6 py-20">
        <div data-reveal className="flex items-end justify-between gap-8">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-white/60">
              Selected Work
            </div>
            <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">
              Detail-first. Brand-consistent.
            </h2>
          </div>
          <div className="text-white/60 text-sm max-w-md hidden md:block">
            Replace these placeholders with your real projects when ready.
          </div>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p) => (
            <motion.div
              key={p.title}
              data-reveal
              whileHover={{ y: -8, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="group rounded-3xl border border-white/10 bg-white/5 overflow-hidden"
            >
              <div className="aspect-[4/3] relative">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition">
                  <div className="absolute -inset-10 blur-3xl bg-[#0B1B3A]/15" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <div className="text-lg font-medium">{p.title}</div>
                    <div className="text-xs uppercase tracking-[0.22em] text-white/60 mt-1">
                      {p.tag}
                    </div>
                  </div>
                  <div className="text-xs uppercase tracking-[0.22em] text-white/60">
                    View →
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-[#0B1B3A]/35 bg-white/5">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div data-reveal className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <div className="text-xs uppercase tracking-[0.25em] text-white/60">
                About
              </div>
              <h3 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">
                A studio approach to visual quality.
              </h3>
            </div>
            <div className="md:col-span-7 text-white/70 leading-relaxed">
              <p>
                Visuals.Jonty delivers polished visuals across retouching,
                photography, design, and edits — with consistency, speed, and
                attention to detail.
              </p>
              <p className="mt-4">
                Ideal for brands, agencies, and teams that need a reliable
                creative partner.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
        <div
          data-reveal
          className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12"
        >
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-white/60">
                Contact
              </div>
              <h3 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">
                Let’s build something premium.
              </h3>
              <p className="mt-4 text-white/70 max-w-2xl">
                Share what you need, timeline, and budget range — I’ll reply
                with the next steps.
              </p>
            </div>

            <div className="flex gap-3">
              <MagneticButton className="bg-[#0B1B3A] text-white hover:bg-[#0B1B3A]/90 border border-[#0B1B3A]/80">
                Email
              </MagneticButton>
              <MagneticButton>Instagram</MagneticButton>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#0B1B3A]/35 py-10">
        <div className="mx-auto max-w-6xl px-6 flex items-center justify-between text-xs uppercase tracking-[0.25em] text-white/50">
          <span>© {new Date().getFullYear()} Visuals.Jonty</span>
          <span>Crafted with motion</span>
        </div>
      </footer>
    </main>
  );
}