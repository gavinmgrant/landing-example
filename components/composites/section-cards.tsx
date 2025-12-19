"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Card from "@/components/composites/card";
import Title from "@/components/primitives/title";
import useMediaQuery from "@/hooks/useMediaQuery";

interface SectionCardsProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
  cards: React.ReactElement<typeof Card>[];
}

export default function SectionCards({
  title,
  subtitle,
  backgroundImage,
  cards,
}: SectionCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const isDesktop = useMediaQuery({ query: "lg" });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.4, 1],
    [
      isDesktop ? "circle(-30% at 50% 150%)" : "circle(0% at 50% 120%)",
      isDesktop ? "circle(90% at 50% 50%)" : "circle(100% at 50% 50%)",
      "circle(100% at 50% 50%)",
    ],
  );

  return (
    <div ref={containerRef} className="mx-auto w-full">
      <div className="mx-auto mt-36 max-w-7xl px-6">
        <Title>{title}</Title>
        <Title className="text-neutral-500">{subtitle}</Title>
      </div>

      <motion.div
        ref={backgroundRef}
        className="sticky top-0 bottom-0 h-screen bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          clipPath,
        }}
      />

      <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-12 px-6">
        {cards.map((card) => card)}
      </div>

      <div className="h-screen w-full"></div>
    </div>
  );
}
