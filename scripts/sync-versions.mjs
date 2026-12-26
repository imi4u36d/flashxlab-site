// 抓取 mimi / mina / midou-ui 的 GitHub Releases 最新 tag，写入 src/versions.generated.json。
// npm run build / npm run assets 前自动执行（prebuild / preassets），页面上的版本号
// 跟随各项目发版自动更新，无需手改常量。
//
// 网络或 API 失败时：保留上一次同步结果（JSON 随仓库提交，可离线使用），不阻塞构建；
// 若 JSON 从未生成过，则报错退出手动同步。

import { readFile, writeFile } from "node:fs/promises";

const REPOS = {
  mimi: "imi4u36d/mimi",
  mina: "imi4u36d/mina",
  midou: "imi4u36d/midou-ui",
};
const OUT = "src/versions.generated.json";

async function latestTag(repo) {
  const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "flashxlab-site-version-sync",
    },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const { tag_name: tag } = await res.json();
  if (!tag) throw new Error("响应缺少 tag_name");
  return tag.startsWith("v") ? tag : `v${tag}`;
}

const versions = {};
let failed = false;
for (const [key, repo] of Object.entries(REPOS)) {
  try {
    versions[key] = await latestTag(repo);
    console.log(`✓ ${key} ${versions[key]}`);
  } catch (err) {
    failed = true;
    console.error(`✗ ${key} (${repo}): ${err.message}`);
  }
}

if (failed) {
  // 部分失败时整体保留旧文件，避免半新半旧。
  try {
    await readFile(OUT, "utf8");
    console.error(`部分版本同步失败，保留上次的 ${OUT}`);
  } catch {
    console.error(`${OUT} 不存在且无法生成——请检查网络后重试`);
    process.exit(1);
  }
} else {
  await writeFile(OUT, JSON.stringify(versions, null, 2) + "\n");
  console.log(`✓ ${OUT}`);
}