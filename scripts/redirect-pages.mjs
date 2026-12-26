import { readdirSync, writeFileSync } from 'node:fs';
import { join, sep } from 'node:path';

// 只为原有页面生成跳转。保留旧图片地址和 RSS，已下架的文章仍返回 404。
for (const file of readdirSync('dist', { recursive: true })) {
  const parts = file.split(sep);
  if (parts.pop() !== 'index.html') continue;
  const target = 'https://sorwcyra.github.io/' + parts.map(part => encodeURIComponent(part) + '/').join('');
  writeFileSync(join('dist', file), `<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<title>博客已迁移 · Sorwcyra</title>
<link rel="canonical" href="${target}">
<script>location.replace("${target}" + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0; url=${target}">
<a href="${target}">前往新地址</a>
</html>
`);
}
