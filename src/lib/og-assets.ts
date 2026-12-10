import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { DATA } from "@/data/resume";

// OG images are rendered once at build time (static export), so assets come
// from the local public/ directory rather than over the network.
const readPublicFile = (path: string) =>
  readFile(join(process.cwd(), "public", path));

export async function loadOgFonts() {
  const [cabinetGrotesk, clashDisplay] = await Promise.all([
    readPublicFile("fonts/CabinetGrotesk-Medium.ttf"),
    readPublicFile("fonts/ClashDisplay-Semibold.ttf"),
  ]);
  return { cabinetGrotesk, clashDisplay };
}

export async function loadOgAvatar() {
  if (!DATA.avatarUrl) return undefined;
  const avatar = await readPublicFile(DATA.avatarUrl);
  return `data:image/jpeg;base64,${avatar.toString("base64")}`;
}
