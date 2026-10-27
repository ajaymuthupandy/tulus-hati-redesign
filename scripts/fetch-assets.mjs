// Downloads the original Tulus Hati photographs and logo from the Wix CDN into /public.
// Run once: `npm run assets`
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "public", "images");

const IMAGES = {
  "flower-ceremony": "07f557_07ac0accb132407d9388e1ab26ff1dd4~mv2.jpg",
  "dining-pavilion": "07f557_0b9ba79a7232476b93f27199bd5e011c~mv2.jpg",
  "shala-class": "07f557_0bc0f3e3ace242f38d07a7271a7bafaf~mv2.jpeg",
  "reception-welcome": "07f557_1093ca458d2d4c54a287124a9ab60a98~mv2.jpeg",
  "food-duck": "07f557_20ee7de4b6ba493fae9b50b67bce1142~mv2.jpg",
  "food-soup": "07f557_213fea53f57d4fc58317997c0a6c7ad1~mv2.jpg",
  "bathroom-stone": "07f557_25ec832ecc9a4e05ba3e1a552c4115fc~mv2.jpg",
  "food-soup-rattan": "07f557_2ba13e21800b4c4995ebae3b7df95bf3~mv2.jpg",
  "pool-loungers": "07f557_304b6275e4fd478db2a72b8e87abf3c2~mv2.jpg",
  "room-twin": "07f557_3a35a0a99f5346e58cc0ab828406e802~mv2.jpg",
  "aerial": "07f557_3a9ea8b3c1964bba915c2c42af2443c7~mv2.jpeg",
  "room-canopy": "07f557_3fe7518514df41b1a41eec33da2d8a4b~mv2.jpeg",
  "lounge": "07f557_4257e139040c49819825aed5a7615009~mv2.jpg",
  "shala-rest": "07f557_490a8b4dad144fe6ab8efb5cafd24cf9~mv2.jpg",
  "room-double": "07f557_494063ddbe894469bf7157408c985c55~mv2.jpg",
  "pool-breakfast-guests": "07f557_6f85815454f142b8a7b3fa27daa385e2~mv2.jpg",
  "shala-hammock": "07f557_742ecaf760a540b7bad35cad7d2918b6~mv2.jpeg",
  "shala-circle": "07f557_77f83b1048334b729e2227ef9f25424e~mv2.jpg",
  "sign": "07f557_7a05dc8179bc406387429262ce41e8b1~mv2.jpg",
  "shala-view": "07f557_7f3ae1262aac4321b8f6e15832b300e2~mv2.jpg",
  "group": "07f557_80ada72b559c45338dbdc20287223a33~mv2.jpeg",
  "balinese-dance": "07f557_8274790792cc47f5a0c7a42818e908e2~mv2.jpeg",
  "villa": "07f557_9453c405ae264577970d53801fff64c8~mv2.jpg",
  "shala-yoga": "07f557_97002b62128344ddbab8dd4a63ecc128~mv2.jpeg",
  "reception": "07f557_b6f028d4f8be4fe18235413ab301697d~mv2.jpg",
  "room-evening": "07f557_d203620d507e4b799ede73cd2d5775c2~mv2.jpeg",
  "food-rolls": "07f557_d272846a13e349919d93697fa7f61f62~mv2.jpg",
  "rice-field": "07f557_d83e0bce8cca4e3391a9f71b653a4e9c~mv2.jpg",
  "bathroom-garden": "07f557_e27482c6da9e4771b971817fb79052d9~mv2.jpg",
  "floating-breakfast": "07f557_e4a85050e1a84953997214acabea2e2e~mv2.jpg",
  "pool-garden": "07f557_e62159b40a40472a9a9517fbcbc6427a~mv2.jpg",
  "shala-empty": "07f557_e6a5aee6ee3e445aa85929a7d98eab19~mv2.jpg",
  "garden-entrance": "07f557_efacc639de96404397b47c2992e0ab27~mv2.jpg",
  "massage": "93528b_5617a21eb7d24f7482fad59ab71907e1~mv2.jpg",
  "temple": "93528b_927c102c6d8142ab9aab91260141462a~mv2.jpg",
};
const LOGO = "07f557_f2ebf578b40845d1a1a76afeeaedcbc0~mv2.png";

async function get(url) {
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

await mkdir(outDir, { recursive: true });

for (const [name, id] of Object.entries(IMAGES)) {
  const buf = await get(`https://static.wixstatic.com/media/${id}`);
  const out = await sharp(buf).rotate().resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 84, mozjpeg: true }).toBuffer({ resolveWithObject: true });
  await writeFile(path.join(outDir, `${name}.jpg`), out.data);
  console.log(`✓ ${name} ${out.info.width}×${out.info.height}`);
}

const logo = await get(`https://static.wixstatic.com/media/${LOGO}`);
await writeFile(path.join(root, "public", "logo.png"), await sharp(logo).resize({ width: 1200 }).png().toBuffer());
// The mark sits above the wordmark; crop the top 72% and trim the transparent edges.
const meta = await sharp(logo).metadata();
const markArea = await sharp(logo).extract({ left: 0, top: 0, width: meta.width, height: Math.round(meta.height * 0.72) }).png().toBuffer();
await writeFile(path.join(root, "public", "logo-mark.png"), await sharp(await sharp(markArea).trim().png().toBuffer()).resize({ width: 400 }).png().toBuffer());
await writeFile(path.join(root, "app", "icon.png"), await sharp(path.join(root, "public", "logo-mark.png")).resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer());
console.log("✓ logo, logo-mark, icon");

