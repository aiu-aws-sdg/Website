import fs from 'node:fs';
import path from 'node:path';

const targetDir = path.resolve('public/images');
const sourceDir = '/home/sobil/snap/antigravity-cli/common/.gemini/antigravity-cli/brain/7d55f8b8-3fad-4b2a-be6f-cd9fa921992f';

const mediaMap = [
  ['hero_builders_1798561080326.jpg', 'hero-builders.jpg'],
  ['workshop_hands_on_1798561091371.jpg', 'workshop-hands-on.jpg'],
  ['hackathon_night_v2_1798561114547.jpg', 'hackathon-night.jpg'],
  ['campus_community_1798561087410.jpg', 'campus-community.jpg'],
];

fs.mkdirSync(targetDir, { recursive: true });

let copied = 0;
for (const [sourceFile, targetFile] of mediaMap) {
  const dest = path.join(targetDir, targetFile);
  if (fs.existsSync(dest)) continue;
  const src = path.join(sourceDir, sourceFile);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    copied++;
  }
}

if (copied > 0) {
  process.stdout.write(`Synced ${copied} generated editorial photo(s) into public/images/.\n`);
}
