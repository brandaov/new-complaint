"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const GENRES = ["Nu Metal", "Indie", "Grunge"] as const;

const SOCIAL_LINKS = [
  { name: "Instagram", href: "#" },
  { name: "Spotify", href: "#" },
  { name: "YouTube", href: "#" },
] as const;

const ARTWORKS = [
  { src: "/logo-alternative-1.jpeg", alt: "New Complaint — Spider artwork" },
  { src: "/logo-alternative-2.jpeg", alt: "New Complaint — Gaze artwork" },
  { src: "/logo-alternative-3.jpeg", alt: "New Complaint — Insect artwork" },
] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

function SectionDivider() {
  return (
    <div className="absolute top-0 left-1/2 h-px w-24 -translate-x-1/2 bg-linear-to-r from-transparent via-blood/60 to-transparent" />
  );
}

function Navigation() {
  return (
    <motion.nav
      className="fixed top-0 right-0 left-0 z-40 flex items-center justify-between px-6 py-5 sm:px-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5, duration: 1 }}
    >

      <Image src="/band-name.png" alt="New Complaint" width={150} height={150} />

      <div className="hidden items-center gap-6 sm:flex">
        {SOCIAL_LINKS.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-[10px] uppercase tracking-[0.2em] text-white/40 transition-colors duration-300 hover:text-white"
          >
            {link.name}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}

function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-screen items-center justify-center overflow-hidden"
    >
      <motion.div
        style={{ opacity, scale, y }}
        className="relative z-10"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <Image
          src="/main-logo.jpeg"
          alt="New Complaint"
          width={420}
          height={630}
          priority
          className="red-glow w-[280px] sm:w-[360px] md:w-[420px]"
        />
      </motion.div>

      <motion.div
        className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blood/5 blur-[120px] sm:h-[700px] sm:w-[700px]"
        animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[16px] uppercase tracking-[0.4em] text-smoke">
            Scroll
          </span>
          <div className="h-8 w-px bg-linear-to-b from-smoke/50 to-blood" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function IdentitySection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 py-32">
      <SectionDivider />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <Image
          src="/band-name.png"
          alt="New Complaint"
          width={700}
          height={120}
          className="red-glow-subtle w-[320px] sm:w-[500px] md:w-[650px]"
        />
      </motion.div>

      <motion.div
        className="mt-14 flex items-center gap-3 sm:gap-5"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={stagger}
      >
        {GENRES.map((genre, i) => (
          <motion.div
            key={genre}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 sm:gap-5"
          >
            <span className="text-[10px] uppercase tracking-[0.35em] text-ash sm:text-xs">
              {genre}
            </span>
            {i < GENRES.length - 1 && (
              <span className="h-px w-4 bg-blood/40 sm:w-8" />
            )}
          </motion.div>
        ))}
      </motion.div>

      <motion.p
        className="mt-16 max-w-md text-center text-sm leading-[1.8] text-smoke/80"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        Born from the collision of nu metal aggression, indie introspection, and
        grunge honesty — raw, visceral, and unapologetic.
      </motion.p>
    </section>
  );
}

function GallerySection() {
  return (
    <section className="relative px-6 py-32 sm:px-12 lg:px-24">
      <SectionDivider />

      <motion.h2
        className="mb-16 text-center text-[10px] uppercase tracking-[0.5em] text-smoke"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        transition={{ duration: 1 }}
      >
        Visual Identity
      </motion.h2>

      <motion.div
        className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={stagger}
      >
        {ARTWORKS.map((artwork) => (
          <motion.div
            key={artwork.src}
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            className="group relative"
          >
            <div className="relative aspect-square overflow-hidden border border-white/4 transition-all duration-500 group-hover:border-blood/30">
              <Image
                src={artwork.src}
                alt={artwork.alt}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 transition-opacity duration-500 group-hover:opacity-0" />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

function FooterSection() {
  return (
    <footer className="relative px-6 pb-12 pt-24">
      <SectionDivider />

      <motion.div
        className="mx-auto flex max-w-4xl flex-col items-center gap-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={stagger}
      >
        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.8 }}
          className="text-center text-lg tracking-wide text-white/90 sm:text-xl"
        >
          Nóis da o cu porra!
        </motion.p>

        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-8"
        >
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[10px] uppercase tracking-[0.3em] text-smoke transition-colors duration-300 hover:text-blood-bright"
            >
              {link.name}
            </a>
          ))}
        </motion.div>

        <motion.p
          variants={fadeIn}
          transition={{ duration: 0.6 }}
          className="pt-8 text-[10px] uppercase tracking-[0.3em] text-smoke/40"
        >
          &copy; {new Date().getFullYear()} New Complaint. All rights reserved.
        </motion.p>
      </motion.div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <main>
      <Navigation />
      <HeroSection />
      <IdentitySection />
      <GallerySection />
      <FooterSection />
    </main>
  );
}
