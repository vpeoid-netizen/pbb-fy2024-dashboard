"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  spin: number;
  life: number;
};

const COLORS = ["#1457d9", "#f4c542", "#15803d", "#0b2a5b", "#ffffff", "#d7a900"];

function ConfettiBurst() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.position = "fixed";
    canvas.style.inset = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "60";
    document.body.appendChild(canvas);

    const context = canvas.getContext("2d");
    if (!context) {
      canvas.remove();
      return;
    }

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const originX = canvas.width / 2;
    const originY = canvas.height * 0.28;
    const particles: Particle[] = Array.from({ length: 140 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 8;
      return {
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        size: 6 + Math.random() * 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)] ?? COLORS[0],
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.3,
        life: 1,
      };
    });

    let frame = 0;
    let animation = 0;
    const draw = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.12;
        particle.vx *= 0.99;
        particle.rotation += particle.spin;
        particle.life -= 0.006;
        context.save();
        context.translate(particle.x, particle.y);
        context.rotate(particle.rotation);
        context.globalAlpha = Math.max(particle.life, 0);
        context.fillStyle = particle.color;
        context.fillRect(-particle.size / 2, -particle.size / 4, particle.size, particle.size / 2);
        context.restore();
      });
      frame += 1;
      if (frame < 180) {
        animation = window.requestAnimationFrame(draw);
      }
    };
    animation = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animation);
      window.removeEventListener("resize", resize);
      canvas.remove();
    };
  }, []);

  return null;
}

export function EligibilityCongratulations() {
  const [open, setOpen] = useState(true);

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="pr-8 text-xl leading-snug text-navy dark:text-white">
              Congratulations! We are eligible for the Performance-Based Bonus
            </DialogTitle>
            <DialogDescription>
              Partido State University met the indicative eligibility threshold for the
              Performance-Based Bonus.
            </DialogDescription>
          </DialogHeader>
          <Image
            src="/eligibility/final-assessment.png"
            alt="Final eligibility assessment showing Partido State University is eligible for the Performance-Based Bonus"
            width={669}
            height={376}
            className="h-auto w-full rounded-xl border border-slate-200"
            priority
          />
        </DialogContent>
      </Dialog>
      {open ? <ConfettiBurst /> : null}
    </>
  );
}
