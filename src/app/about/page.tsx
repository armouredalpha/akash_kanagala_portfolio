import fs from "node:fs";
import path from "node:path";
import { moments, type MediaItem } from "@/data/content";
import AboutClient from "./AboutClient";

const IMAGE = /\.(jpe?g|png|webp|gif|avif)$/i;
const VIDEO = /\.(mp4|webm)$/i;

/** "Unitree G1 walking.mp4" -> "Unitree G1 walking" (dashes and underscores become spaces). */
function captionFor(file: string) {
  const name = path.parse(file).name.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
  return name.charAt(0).toUpperCase() + name.slice(1);
}

/** Anything you drop into public/moments shows up on this page; the file name is the caption. */
function discoverMoments(): MediaItem[] {
  let files: string[] = [];
  try {
    files = fs.readdirSync(path.join(process.cwd(), "public", "moments")).sort();
  } catch {
    return [];
  }
  const known = new Set(moments.map((m) => m.src));
  const found: MediaItem[] = [];
  for (const file of files) {
    const src = `/moments/${encodeURI(file)}`;
    if (known.has(src)) continue;
    if (IMAGE.test(file)) found.push({ type: "image", src, caption: captionFor(file) });
    else if (VIDEO.test(file)) found.push({ type: "video", src, caption: captionFor(file) });
  }
  return found;
}

export default function AboutPage() {
  return <AboutClient extraMoments={discoverMoments()} />;
}
