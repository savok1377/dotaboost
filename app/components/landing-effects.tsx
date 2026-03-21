"use client";

import { useEffect } from "react";

function bindParallax(el: HTMLElement): () => void {
  const onMouseMove = (event: MouseEvent) => {
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    const rotateY = x * 20;
    const rotateX = -y * 20;
    const moveX = x * 6;
    const moveY = y * 6;
    const scale = 1.025;

    el.style.setProperty("--parallax-rx", `${rotateX.toFixed(2)}deg`);
    el.style.setProperty("--parallax-ry", `${rotateY.toFixed(2)}deg`);
    el.style.setProperty("--parallax-tx", `${moveX.toFixed(2)}px`);
    el.style.setProperty("--parallax-ty", `${moveY.toFixed(2)}px`);
    el.style.setProperty("--parallax-scale", scale.toFixed(3));
  };

  const onMouseLeave = () => {
    el.style.setProperty("--parallax-rx", "0deg");
    el.style.setProperty("--parallax-ry", "0deg");
    el.style.setProperty("--parallax-tx", "0px");
    el.style.setProperty("--parallax-ty", "0px");
    el.style.setProperty("--parallax-scale", "1");
  };

  el.addEventListener("mousemove", onMouseMove);
  el.addEventListener("mouseleave", onMouseLeave);

  return () => {
    el.removeEventListener("mousemove", onMouseMove);
    el.removeEventListener("mouseleave", onMouseLeave);
  };
}

function bindCursorGlow(glow: HTMLElement): () => void {
  let rafId = 0;
  let cursorX = 0;
  let cursorY = 0;

  const paint = () => {
    glow.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
    rafId = 0;
  };

  const onMouseMove = (event: MouseEvent) => {
    cursorX = event.clientX;
    cursorY = event.clientY;
    glow.classList.add("is-active");

    if (!rafId) {
      rafId = window.requestAnimationFrame(paint);
    }
  };

  const onMouseOut = (event: MouseEvent) => {
    if (!event.relatedTarget) {
      glow.classList.remove("is-active");
    }
  };

  window.addEventListener("mousemove", onMouseMove, { passive: true });
  window.addEventListener("mouseout", onMouseOut);

  return () => {
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseout", onMouseOut);

    if (rafId) {
      window.cancelAnimationFrame(rafId);
    }
  };
}

export function LandingEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    const revealElements = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal"),
    );
    const parallaxElements = Array.from(
      document.querySelectorAll<HTMLElement>(".parallax-card"),
    );
    const cursorGlow = document.querySelector<HTMLElement>(
      ".landing-cursor-glow",
    );

    let observer: IntersectionObserver | null = null;

    if (reduceMotion) {
      revealElements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    revealElements.forEach((el) => observer?.observe(el));

    const cleanups: Array<() => void> = [];

    if (hasFinePointer) {
      cleanups.push(...parallaxElements.map((el) => bindParallax(el)));

      if (cursorGlow) {
        cleanups.push(bindCursorGlow(cursorGlow));
      }
    }

    return () => {
      observer?.disconnect();
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return null;
}
