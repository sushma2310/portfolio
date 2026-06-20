"use client";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20"
    >
      {/* Background gradient orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-float absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-primary/15 blur-[120px]" />
        <div className="animate-float delay-300 absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-accent/15 blur-[120px]" />
        <div className="animate-glow-pulse absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[80px]" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Top badge */}
        <div className="animate-fade-up mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-5 py-2 text-sm font-medium text-primary backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          WordPress &amp; WooCommerce Experts
        </div>

        {/* Headline */}
        <h1 className="animate-fade-up delay-100 mb-6 text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
          We Build{" "}
          <span className="gradient-text">High-Converting</span>
          <br />
          WordPress &amp; E&#8209;Commerce Sites
        </h1>

        {/* Subtitle */}
        <p className="animate-fade-up delay-200 mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          From stunning storefronts to powerful custom themes — we craft
          WordPress experiences that turn visitors into customers and clicks
          into revenue.
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-up delay-300 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "group relative overflow-hidden bg-gradient-to-r from-primary to-accent px-8 py-6 text-base font-semibold shadow-xl shadow-primary/30 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/50 hover:scale-105 cursor-pointer"
            )}
          >
            Start Your Project
            <svg
              className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </a>
          <a
            href="#portfolio"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "border-border/50 bg-secondary/50 px-8 py-6 text-base font-semibold backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-primary/10 cursor-pointer"
            )}
          >
            View Our Work
          </a>
        </div>

        {/* Stats row */}
        <div className="animate-fade-up delay-500 mt-20 grid grid-cols-3 gap-8 border-t border-border/30 pt-10">
          {[
            { value: "50+", label: "Projects Delivered" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "5+", label: "Years of Experience" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold gradient-text sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex h-8 w-5 items-start justify-center rounded-full border-2 border-muted-foreground/30 p-1">
          <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" />
        </div>
      </div>
    </section>
  );
}
