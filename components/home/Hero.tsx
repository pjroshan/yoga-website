"use client";

import { Button } from "@/components/ui/Button";
import { photos } from "@/lib/data/images";
import { siteConfig } from "@/lib/data/site";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);

  return (
    <section
      ref={ref}
      className="relative isolate min-h-[100svh] overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <Image
          src={photos.hero}
          alt="Calm yoga practice in soft natural light"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--hero-overlay)" }}
          aria-hidden
        />
      </motion.div>

      <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 py-28 sm:px-6 lg:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl text-white"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-secondary">
            {siteConfig.owner.name} · {siteConfig.owner.credentials}
          </p>
          <h1
            id="hero-heading"
            className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            {siteConfig.name}
          </h1>
          <p className="mt-4 text-xl font-medium text-white/95 sm:text-2xl">
            {siteConfig.tagline}
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Premium therapeutic yoga, Ayurveda, meditation, sound healing, and Reiki —
            guided with clinical care and mindful presence.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/book" size="lg">
              Book Consultation
            </Button>
            <Button
              href="/schedule"
              size="lg"
              variant="outline"
              className="border-white/40 bg-white/10 text-white hover:border-white hover:bg-white/20 hover:text-white"
            >
              Join Yoga Classes
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
