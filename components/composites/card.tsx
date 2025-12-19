"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import useMediaQuery from "@/hooks/useMediaQuery";

interface CardProps {
  title: string;
  subtitle: string;
  step?: number;
  description: string;
  image?: string;
}

export default function Card({
  title,
  subtitle,
  step,
  description,
  image,
}: CardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isDesktop = useMediaQuery({ query: "lg" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [isDesktop ? "start 0.25" : "start 0.1", "start start"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const opacity = useTransform(scrollYProgress, [0.95, 1], [1, 0]);

  return (
    <div style={{ perspective: "1000px", transformStyle: "preserve-3d" }}>
      <motion.div
        className="flex max-w-120 flex-col items-end justify-between gap-4 rounded-xl bg-white p-4 lg:aspect-[14/3.5] lg:max-w-none lg:flex-row"
        ref={ref}
        style={{
          rotateX,
          transformStyle: "preserve-3d",
          opacity,
        }}
      >
        <div className="flex w-full items-start justify-start lg:w-1/4 lg:items-start lg:justify-start">
          <h2 className="text-fluid-xl absolute -top-2 left-4 font-medium text-neutral-500/80 lg:top-auto lg:-bottom-4 lg:left-4">
            {step}
          </h2>
        </div>

        <div className="flex w-full flex-col justify-between gap-2 self-stretch pt-24 sm:pt-32 lg:w-1/2 lg:pt-0">
          <h1 className="text-fluid-md pb-6 font-medium sm:pb-10 lg:pb-0">
            {title}
          </h1>
          <div className="border-t border-gray-300 pt-4 xl:pt-5">
            <p className="font-space-grotesk pb-5 text-sm xl:pb-6">
              {subtitle}
            </p>
            <p className="text-fluid-sm leading-tight">{description}</p>
          </div>
        </div>

        {image && (
          <div className="relative h-full min-h-62.5 w-full shrink-0 overflow-hidden lg:aspect-square lg:w-auto">
            <Image src={image} alt={title} fill className="object-cover" />
          </div>
        )}
      </motion.div>
    </div>
  );
}
