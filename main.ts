// Mothkeeper — a four-line game pitch for The Hundred-Play Pitch Jam.
// The pitch is assembled from labelled lines, validated against the gate
// (exactly 4 lines, 1-800 characters, at most 120 words), then written to
// entry.txt in MAKEFUN_OUTPUT_DIR (or the repo's output/ folder).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface PitchLine {
  label: string;
  text: string;
}

const LINES: PitchLine[] = [
  { label: "", text: "Mothkeeper" },
  {
    label: "Hook",
    text: "Breed moths whose wing patterns become the maze, then fly the maze your moth just drew.",
  },
  {
    label: "Core loop",
    text: "In the first 30 seconds you release your moth into a glowing maze, steer it through corridors traced from its own wings, and eat lantern-light before the flame gutters out.",
  },
  {
    label: "Why replay",
    text: "Every moth hatches with new wing markings, so every maze is new; rare mutations unlock glowing wings, and one perfect flight from a moth you bred yourself is the reason to breed one more.",
  },
];

function renderPitch(lines: PitchLine[]): string {
  return lines
    .map(({ label, text }) => (label ? `${label}: ${text}` : text))
    .join("\n");
}

function validatePitch(pitch: string, lines: PitchLine[]): void {
  if (lines.length !== 4) {
    throw new Error(`Pitch must have exactly 4 lines, got ${lines.length}`);
  }
  if (pitch.length < 1 || pitch.length > 800) {
    throw new Error(`Pitch must be 1-800 characters, got ${pitch.length}`);
  }
  const words = pitch.trim().split(/\s+/).length;
  if (words > 120) {
    throw new Error(`Pitch must be at most 120 words, got ${words}`);
  }
  const hook = lines[1].text;
  if (hook.split(/[.!?]/).filter((part) => part.trim().length > 0).length !== 1) {
    throw new Error("Hook must be a single sentence");
  }
  if (pitch.trim() !== pitch || pitch.trim().length === 0) {
    throw new Error("Pitch must not be only whitespace or padded");
  }
}

function resolveOutputDir(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (envDir) return envDir;
  return join(import.meta.dirname, "output");
}

const pitch = renderPitch(LINES);
validatePitch(pitch, LINES);

const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, pitch, "utf8");
console.log(`Wrote ${pitch.length} characters to ${outPath}`);
