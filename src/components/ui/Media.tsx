"use client";

import { useEffect, useMemo, useState } from "react";
import { tagLogos, type MediaItem } from "@/data/content";

/** Resolves true when the file exists and the browser can read it, false otherwise (or after 8 s). */
function probe(item: MediaItem): Promise<boolean> {
  return new Promise((resolve) => {
    const timer = window.setTimeout(() => resolve(false), 8000);
    const done = (ok: boolean) => {
      window.clearTimeout(timer);
      resolve(ok);
    };
    if (item.type === "image") {
      const img = new Image();
      img.onload = () => done(true);
      img.onerror = () => done(false);
      img.src = item.src;
    } else {
      const video = document.createElement("video");
      video.preload = "metadata";
      video.onloadedmetadata = () => done(true);
      video.onerror = () => done(false);
      video.src = item.src;
    }
  });
}

/**
 * Returns only the media files that actually exist, so a project whose pictures
 * have not been added yet simply shows nothing instead of broken images.
 */
export function useLoadedMedia(items: MediaItem[] | undefined) {
  const [loaded, setLoaded] = useState<MediaItem[]>([]);

  useEffect(() => {
    if (!items || items.length === 0) return;
    let cancelled = false;
    Promise.all(items.map(probe)).then((ok) => {
      if (!cancelled) setLoaded(items.filter((_, i) => ok[i]));
    });
    return () => {
      cancelled = true;
    };
  }, [items]);

  return loaded;
}

/** One picture or video in a framed card. Wide photos fill the frame; tall ones are shown whole. */
export function MediaTile({ item, caption }: { item: MediaItem; caption?: string }) {
  const [wide, setWide] = useState(true);
  return (
    <figure
      className="group overflow-hidden rounded-sm"
      style={{ background: "rgba(var(--rgb-card),0.7)", border: "1px solid var(--c-border)" }}
    >
      <div className="relative aspect-video w-full" style={{ background: item.type === "video" ? "#16100f" : "var(--c-surface, #f1ebe8)" }}>
        {item.type === "video" ? (
          <video
            src={item.src}
            controls
            muted
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-contain"
          />
        ) : (
          <a href={item.src} target="_blank" rel="noopener noreferrer" className="absolute inset-0 block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.src}
              alt={item.caption}
              loading="lazy"
              onLoad={(e) => setWide(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight >= 1.4)}
              className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${wide ? "object-cover" : "object-contain"}`}
            />
          </a>
        )}
      </div>
      <figcaption className="px-4 py-3 font-mono text-[13px] tracking-[0.08em]" style={{ color: "var(--c-muted)" }}>
        {caption ?? item.caption}
      </figcaption>
    </figure>
  );
}

/** Photos and videos for one project. Renders nothing until at least one file exists. */
export function MediaGallery({ media }: { media?: MediaItem[] }) {
  const items = useLoadedMedia(media);
  if (items.length === 0) return null;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <MediaTile key={item.src} item={item} />
      ))}
    </div>
  );
}

/** Project cover photo laid over the procedural thumbnail; invisible until the file exists. */
export function CoverImage({ src, alt }: { src: string; alt: string }) {
  const items = useMemo<MediaItem[]>(() => [{ type: "image", src, caption: alt }], [src, alt]);
  const loaded = useLoadedMedia(items);
  if (loaded.length === 0) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
  );
}

/** A technology tag with its logo when we have one. */
export function TechChip({
  label,
  className = "",
  style,
}: {
  label: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const logo = tagLogos[label.toLowerCase()];
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`} style={style}>
      {logo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/logos/${logo}`} alt="" width={14} height={14} className="h-3.5 w-3.5 shrink-0 object-contain" />
      )}
      {label}
    </span>
  );
}
