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

/** Anything you drop into public/moments shows up on this page. Caption = captions.json entry for that file,
 *  otherwise the file name. captions.json looks like: { "unitree-go2.mp4": "Unitree Go2 walking" } */
function discoverMoments(): MediaItem[] {
  const dir = path.join(process.cwd(), "public", "moments");
  let files: string[] = [];
  try {
    files = fs.readdirSync(dir).sort();
  } catch {
    return [];
  }
  let custom: Record<string, string> = {};
  try {
    custom = JSON.parse(fs.readFileSync(path.join(dir, "captions.json"), "utf8"));
  } catch {
    /* no captions.json, or it isn't valid JSON yet: fall back to file names */
  }
  const known = new Set(moments.map((m) => m.src));
  const found: MediaItem[] = [];
  for (const file of files) {
    const src = `/moments/${encodeURI(file)}`;
    if (known.has(src)) continue;
    const caption = typeof custom[file] === "string" && custom[file].trim() ? custom[file].trim() : captionFor(file);
    if (IMAGE.test(file)) found.push({ type: "image", src, caption });
    else if (VIDEO.test(file)) found.push({ type: "video", src, caption });
  }
  return found;
}

export default function AboutPage() {
  return <AboutClient extraMoments={discoverMoments()} />;
}
