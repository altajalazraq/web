"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Close } from "./icons";

/** Photo grid; a click opens a full-screen viewer with previous/next. */
export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = useCallback((d: number) => setIndex((i) => (i + d + images.length) % images.length), [images.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (!el.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, [step]);

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((src, i) => (
          <li key={src} data-reveal>
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`Open photo ${i + 1} of ${images.length}`}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface"
            >
              <Image
                src={src}
                alt={`${title}, photo ${i + 1}`}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={`${title} photos`}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-navy-deep p-0 backdrop:bg-navy-deep"
      >
        <div className="relative flex h-full flex-col">
          <div className="flex items-center justify-between px-5 py-4 text-white">
            <p className="text-sm text-white/70 tabular-nums">
              {index + 1} / {images.length}
            </p>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Close photos"
              className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <Close />
            </button>
          </div>
          <div className="relative flex-1">
            <Image src={images[index]} alt={`${title}, photo ${index + 1}`} fill sizes="100vw" className="object-contain" />
          </div>
          <div className="flex justify-center gap-3 py-5">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="grid size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <ArrowRight className="size-4 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="grid size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
