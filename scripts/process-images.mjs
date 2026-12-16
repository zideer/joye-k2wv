import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const sourceDir = path.join(root, 'raw-images', 'generated');
const outputRoot = path.join(root, 'public', 'images');

const storyIds = Array.from({ length: 35 }, (_, index) => String(index + 1).padStart(2, '0'));
const decorations = ['home'];
const scenes = [
  'autumn-park',
  'classroom',
  'fishing',
  'huishan-niren',
  'mall-nuts',
  'porcelain',
  'skating',
  'spring-festival',
  'tanghulu',
  'tie-dye',
  'wuxi-old-town',
  'wuxi-train'
];
const characters = [
  'joye',
  'teacher-mi',
  'liwenyun',
  'weijiayue',
  'fangjiatong',
  'yangyilu',
  'zhangshenpu',
  'du-yifei',
  'teacher-natasha',
  'dad',
  'mom',
  'grandma',
  'grandpa',
  'teacher-li',
  'li-dad',
  'fang-ming',
  'wei-mom'
];

const targets = [
  { source: 'hero-home.png', output: 'hero/hero.webp', width: 1792, height: 1024 },
  ...characters.map((id) => ({
    source: `character-${id}.png`,
    output: `characters/${id}.webp`,
    width: 900,
    height: 1200
  })),
  ...[1, 2, 3, 4, 5].map((id) => ({
    source: `chapter-${id}.png`,
    output: `chapters/chapter-${id}.webp`,
    width: 1536,
    height: 1024
  })),
  ...storyIds.map((id) => ({
    source: `story-${id}.png`,
    output: `stories/${id}.webp`,
    width: 1024,
    height: 768
  })),
  ...decorations.map((name) => ({
    source: `decor-${name}.png`,
    output: `decorations/${name}.webp`,
    width: 1024,
    height: 768
  })),
  ...scenes.map((name) => ({
    source: `scene-${name}.png`,
    output: `scenes/${name}.webp`,
    width: 1024,
    height: 768
  }))
];

const cropBottom = async (input, width, height) => {
  const image = sharp(input);
  const meta = await image.metadata();
  const cropHeight = Math.max(1, Math.round(meta.height * 0.95));
  return sharp(input)
    .extract({ left: 0, top: 0, width: meta.width, height: cropHeight })
    .resize(width, height, { fit: 'cover', position: 'attention' })
    .webp({ quality: 82, effort: 5 });
};

await fs.mkdir(outputRoot, { recursive: true });

const missing = [];
const converted = [];
const reused = [];

for (const target of targets) {
  const source = path.join(sourceDir, target.source);
  const output = path.join(outputRoot, target.output);
  try {
    await fs.access(source);
  } catch {
    try {
      await fs.access(output);
      reused.push(target.output);
    } catch {
      missing.push(target.source);
    }
    continue;
  }
  await fs.mkdir(path.dirname(output), { recursive: true });
  const pipeline = await cropBottom(source, target.width, target.height);
  await pipeline.toFile(output);
  const stat = await fs.stat(output);
  converted.push({ output: target.output, kb: Math.round(stat.size / 1024) });
}

console.log(`已转换 ${converted.length} / ${targets.length} 张插画为 WebP。`);
if (reused.length) {
  console.log(`沿用已处理插画 ${reused.length} 张（与上学期共用，无需重复生成）：`);
  for (const item of reused) console.log(`  ${item}`);
}
for (const item of converted) {
  console.log(`  ${item.output.padEnd(36, ' ')} ${String(item.kb).padStart(5, ' ')} KB`);
}
if (missing.length) {
  console.log(`\n缺少原始图片 ${missing.length} 张：`);
  for (const item of missing) console.log(`  ${item}`);
  process.exitCode = 1;
}
