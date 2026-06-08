import React from "react";
import { createRoot } from "react-dom/client";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Camera,
  Gem,
  Layers3,
  Mail,
  Menu,
  MoveDiagonal,
  Palette,
  Phone,
  Ruler,
  Sparkles,
  SquareStack,
} from "lucide-react";
import "./styles.css";

const navItems = ["Story", "Projects", "Process", "Contact"];

const projects = [
  {
    title: "Luxury Living Room",
    label: "Private Residence",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
    span: "md:col-span-7",
  },
  {
    title: "Modern Bedroom",
    label: "Soft Minimalism",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85",
    span: "md:col-span-5",
  },
  {
    title: "Contemporary Office",
    label: "Executive Suite",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    span: "md:col-span-4",
  },
  {
    title: "Minimal Kitchen",
    label: "Material Study",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1300&q=85",
    span: "md:col-span-4",
  },
  {
    title: "Premium Villa Interior",
    label: "Full Home Vision",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1300&q=85",
    span: "md:col-span-4",
  },
  {
    title: "Elegant Workspace",
    label: "Studio Atmosphere",
    image:
      "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1200&q=85",
    span: "md:col-span-12",
  },
];

const features = [
  ["Personalized Design", "Interior narratives shaped around how you live, host, work, and recover.", Palette],
  ["Modern Luxury Concepts", "Quietly confident palettes, sculptural lines, and layered architectural rhythm.", Sparkles],
  ["Space Optimization", "Plans that unlock flow, scale, storage, light, and daily ease without visual noise.", MoveDiagonal],
  ["Premium Materials", "Stone, wood, metals, textiles, and finishes selected for depth and longevity.", Gem],
  ["Attention to Detail", "Every reveal, handle, junction, fabric edge, and light temperature is considered.", Ruler],
  ["End-to-End Vision", "A complete concept language from first mood to final styling direction.", Layers3],
];

const process = ["Consultation", "Concept Design", "Material Planning", "Execution Vision", "Final Styling"];

const reveal = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } },
};

function SectionIntro({ eyebrow, title, text, align = "left" }) {
  return (
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={`mx-auto mb-12 max-w-4xl ${align === "center" ? "text-center" : ""}`}
    >
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-brass">{eyebrow}</p>
      <h2 className="font-display text-5xl leading-[0.95] text-ink md:text-7xl">{title}</h2>
      {text && <p className="mt-6 max-w-2xl text-base leading-8 text-soot/70 md:text-lg">{text}</p>}
    </motion.div>
  );
}

function App() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.35], [0, 120]);
  const heroScale = useTransform(scrollYProgress, [0, 0.35], [1.04, 1]);

  return (
    <main className="min-h-screen overflow-hidden bg-bone text-ink">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-ink/55 px-5 py-4 text-bone backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a href="#top" className="font-display text-2xl tracking-wide">Vandana Interior</a>
          <div className="hidden items-center gap-9 text-xs font-medium uppercase tracking-[0.24em] text-bone/78 md:flex">
            {navItems.map((item) => (
              <a className="transition hover:text-brass" href={`#${item.toLowerCase()}`} key={item}>
                {item}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-bone/30 px-5 py-2 text-xs uppercase tracking-[0.22em] transition hover:border-brass hover:bg-brass hover:text-ink md:flex"
          >
            Enquire <ArrowUpRight size={15} />
          </a>
          <button className="grid h-10 w-10 place-items-center rounded-full border border-bone/20 md:hidden" aria-label="Open menu">
            <Menu size={18} />
          </button>
        </div>
      </motion.nav>

      <section id="top" className="relative min-h-screen bg-ink text-bone">
        <motion.div
          style={{ y: heroY, scale: heroScale }}
          className="absolute inset-0 bg-cover bg-center"
          aria-hidden="true"
        >
          <img
            className="h-full w-full object-cover"
            src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=2200&q=90"
            alt=""
          />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,16,13,.88),rgba(20,16,13,.40),rgba(20,16,13,.18))]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-5 pb-16 pt-32 md:px-8 md:pb-24"
        >
          <motion.p variants={reveal} className="mb-6 text-xs font-semibold uppercase tracking-[0.36em] text-brass">
            Luxury Interior Design Studio
          </motion.p>
          <motion.h1 variants={reveal} className="max-w-5xl font-display text-[18vw] leading-[0.76] tracking-normal md:text-[9.5rem]">
            Vandana Interior
          </motion.h1>
          <motion.div variants={reveal} className="mt-8 grid max-w-5xl gap-8 md:grid-cols-[1.2fr_.8fr] md:items-end">
            <p className="max-w-2xl text-2xl leading-tight text-bone/92 md:text-4xl">
              Designing spaces that feel timeless, intimate, and unmistakably yours.
            </p>
            <p className="text-sm leading-7 text-bone/68">
              We shape modern interiors through proportion, material honesty, crafted detail, and a cinematic sense of atmosphere.
            </p>
          </motion.div>
          <motion.div variants={reveal} className="mt-10 flex flex-wrap gap-4">
            <a className="rounded-full bg-bone px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-ink transition hover:bg-brass" href="#projects">
              Explore Projects
            </a>
            <a className="rounded-full border border-bone/30 px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-bone transition hover:border-brass hover:text-brass" href="#contact">
              Get In Touch
            </a>
          </motion.div>
        </motion.div>
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="absolute right-6 top-32 hidden w-44 border border-bone/18 bg-bone/10 p-4 text-xs leading-6 text-bone/78 backdrop-blur-md md:block"
        >
          <span className="font-display text-4xl text-brass">14</span>
          <br />
          curated design directions for modern living.
        </motion.div>
      </section>

      <section id="story" className="bg-ink px-5 py-24 text-bone md:px-8 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[.9fr_1.1fr] md:items-center">
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="relative min-h-[520px]">
            <img
              className="absolute left-0 top-8 h-[78%] w-[72%] object-cover shadow-soft"
              src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1100&q=85"
              alt="Warm modern living room with refined neutral furniture"
            />
            <img
              className="absolute bottom-0 right-0 h-[48%] w-[48%] border-[10px] border-ink object-cover shadow-glow"
              src="https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=900&q=85"
              alt="Luxury interior material and furniture detail"
            />
          </motion.div>
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="md:pl-10">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.32em] text-brass">Brand Story</p>
            <h2 className="font-display text-5xl leading-none md:text-7xl">
              Interiors with feeling, precision, and quiet permanence.
            </h2>
            <p className="mt-7 text-lg leading-9 text-bone/70">
              Vandana Interior creates deeply personal interiors where elegance and function move together. Every home is approached as a composition of light, texture, proportion, storage, and ritual, refined until modern living feels effortless.
            </p>
            <div className="mt-10 grid grid-cols-3 border-y border-bone/12 py-7 text-center">
              {["Material", "Mood", "Flow"].map((item) => (
                <div key={item}>
                  <p className="font-display text-3xl text-brass">0{item.length}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.24em] text-bone/55">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="projects" className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Featured Projects"
            title="A gallery of atmospheres, not templates."
            text="Sample visual directions for residences, villas, offices, kitchens, and workspaces composed with a luxury editorial rhythm."
          />
          <div className="grid auto-rows-[360px] grid-cols-1 gap-5 md:grid-cols-12 md:auto-rows-[420px]">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-70px" }}
                transition={{ delay: index * 0.04 }}
                className={`group relative overflow-hidden bg-ink ${project.span}`}
              >
                <img className="h-full w-full object-cover transition duration-700 group-hover:scale-105" src={project.image} alt={`${project.title} interior concept`} />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/82 via-ink/8 to-transparent transition group-hover:from-ink/72" />
                <div className="absolute left-6 right-6 top-6 flex items-center justify-between">
                  <span className="rounded-full bg-bone/88 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-ink">{project.label}</span>
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-bone/35 text-bone backdrop-blur-md transition group-hover:border-brass group-hover:bg-brass group-hover:text-ink">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
                <h3 className="absolute bottom-6 left-6 max-w-[80%] font-display text-4xl leading-none text-bone md:text-5xl">
                  {project.title}
                </h3>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-parchment px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionIntro eyebrow="Why Choose Us" title="A luxury process with practical intelligence." align="center" />
          <div className="grid gap-px overflow-hidden bg-ink/10 md:grid-cols-3">
            {features.map(([title, text, Icon], index) => (
              <motion.div
                key={title}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group bg-parchment p-8 transition hover:bg-ink hover:text-bone md:p-10"
              >
                <Icon className="mb-10 text-brass transition group-hover:scale-110" size={30} />
                <h3 className="font-display text-3xl leading-none">{title}</h3>
                <p className="mt-5 leading-7 text-soot/68 transition group-hover:text-bone/68">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-moss px-5 py-24 text-bone md:px-8 md:py-32">
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:80px_80px]" />
        <div className="relative mx-auto max-w-7xl">
          <SectionIntro eyebrow="Client Notes" title="Trust built through atmosphere and detail." text="An editorial testimonial composition for a premium brand story." />
          <div className="relative min-h-[470px]">
            {[
              ["Vandana Interior transformed our home into something timeless and luxurious.", "Villa Owner, Chennai", "left-0 top-4 md:w-[48%]"],
              ["Every material felt intentional. The final direction was calm, refined, and deeply personal.", "Founder Residence", "right-0 top-28 md:w-[43%]"],
              ["Their eye for proportion changed how every room feels from morning to evening.", "Workspace Client", "left-[10%] bottom-0 md:w-[42%]"],
            ].map(([quote, name, pos], index) => (
              <motion.figure
                key={quote}
                initial={{ opacity: 0, y: 36, rotate: index === 1 ? 2 : -1 }}
                whileInView={{ opacity: 1, y: 0, rotate: index === 1 ? 1 : -0.5 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.12 }}
                className={`relative mb-5 border border-bone/16 bg-bone/10 p-7 shadow-soft backdrop-blur-xl md:absolute ${pos}`}
              >
                <blockquote className="font-display text-3xl leading-tight md:text-5xl">“{quote}”</blockquote>
                <figcaption className="mt-8 text-xs uppercase tracking-[0.24em] text-brass">{name}</figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionIntro eyebrow="Process" title="From first conversation to final styling language." align="center" />
          <div className="grid gap-4 md:grid-cols-5">
            {process.map((step, index) => (
              <motion.div
                key={step}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="relative min-h-56 border border-ink/10 bg-bone p-6 shadow-[0_24px_70px_rgba(20,16,13,.08)]"
              >
                <p className="font-display text-6xl text-brass/70">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="absolute bottom-6 left-6 right-6 font-display text-3xl leading-none">{step}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-ink px-5 py-24 text-bone md:px-8 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.1fr_.9fr] md:items-center">
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.32em] text-brass">Start A Project</p>
            <h2 className="font-display text-6xl leading-[0.9] md:text-8xl">Let’s transform your space into something extraordinary.</h2>
          </motion.div>
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="border border-bone/14 bg-bone/8 p-7 backdrop-blur-xl md:p-10">
            <p className="text-lg leading-8 text-bone/70">For residences, villas, boutique offices, and full interior direction, connect with Vandana Interior.</p>
            <div className="mt-9 space-y-5">
              <a className="flex items-center gap-4 border-b border-bone/12 pb-5 transition hover:text-brass" href="tel:+910000000000">
                <Phone size={20} /> +91 00000 00000
              </a>
              <a className="flex items-center gap-4 border-b border-bone/12 pb-5 transition hover:text-brass" href="mailto:hello@vandanainterior.studio">
                <Mail size={20} /> hello@vandanainterior.studio
              </a>
              <a className="flex items-center gap-4 transition hover:text-brass" href="https://instagram.com" target="_blank" rel="noreferrer">
                <Camera size={20} /> @vandanainterior
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-ink/10 bg-bone px-5 py-9 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <SquareStack className="text-brass" size={22} />
            <span className="font-display text-3xl">Vandana Interior</span>
          </div>
          <div className="flex flex-wrap gap-6 text-xs uppercase tracking-[0.22em] text-soot/60">
            {navItems.map((item) => (
              <a className="hover:text-ink" href={`#${item.toLowerCase()}`} key={item}>{item}</a>
            ))}
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-soot/45">© 2026 Vandana Interior</p>
        </div>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
