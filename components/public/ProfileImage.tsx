"use client";

import Image from "next/image";
import { useState } from "react";

interface ProfileImageProps {
  src: string;
  name: string;
  className?: string;
}

export function ProfileImage({ src, name, className = "" }: ProfileImageProps) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div
        aria-label={`${name} profile image placeholder`}
        className={`flex aspect-[4/5] w-full items-center justify-center rounded-[2rem] bg-gradient-to-br from-blue-100 via-indigo-100 to-slate-200 text-7xl font-semibold tracking-tight text-blue-700 ring-1 ring-slate-200 dark:from-blue-950 dark:via-indigo-950 dark:to-slate-800 dark:text-blue-200 dark:ring-slate-700 ${className}`}
        role="img"
      >
        MK
      </div>
    );
  }

  return (
    <div className={`relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-slate-100 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700 ${className}`}>
      <Image
        alt={name}
        className="object-cover object-top"
        fill
        onError={() => setFailed(true)}
        priority
        sizes="(max-width: 768px) 80vw, 36vw"
        src={src}
      />
    </div>
  );
}
