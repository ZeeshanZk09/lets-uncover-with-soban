"use client";

import Image from "next/image";

interface LogoProps {
  className?: string;
  height?: number;
  width?: number;
}

export function Logo({
  className,
  height = 40,
  width = 140,
}: LogoProps) {
  return (
    <Image
      src="/letsuncover_logo.png"
      alt="Lets Uncover"
      className={className}
      height={height}
      width={width}
      priority
      unoptimized
    />
  );
}
