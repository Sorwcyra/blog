// 下架内容保留在仓库中，笔记重新同步后也不参与站点构建。
const postModules = import.meta.glob(
  ['../posts/*.md', '!../posts/fazhiyun-rag-pipeline.md'], { eager: true }
);
const noteModules = import.meta.glob(
  ['../notes/*.md', '!../notes/law-llm-lora-finetune.md'], { eager: true }
);
const covers = import.meta.glob(
  ['../images/posts/*.webp', '!../images/posts/fazhiyun-rag-pipeline.webp'],
  { eager: true, import: 'default' }
);

function toEntry([path, mod], kind) {
  const slug = path.split('/').pop().replace(/\.md$/, '');
  const fm = mod.frontmatter ?? {};
  return {
    slug,
    kind,
    cover: kind === 'post' ? covers[`../images/posts/${slug}.webp`]?.src : undefined,
    minutes: kind === 'post' ? Math.max(1, Math.ceil(mod.rawContent().replace(/\s/g, '').length / 400)) : null,
    title: fm.title ?? slug,
    summary: fm.summary ?? '',
    date: fm.date ? String(fm.date).slice(0, 10) : '',
    tags: fm.tags ?? [],
    origin: fm.origin ?? '',
    Content: mod.default
  };
}

const byDateDesc = (a, b) => (a.date < b.date ? 1 : -1);

/** 原创文章 */
export function getPosts() {
  return Object.entries(postModules).map((e) => toEntry(e, 'post')).sort(byDateDesc);
}

/** 从 Obsidian 同步过来的学习笔记 */
export function getNotes() {
  return Object.entries(noteModules).map((e) => toEntry(e, 'note')).sort(byDateDesc);
}

/** 全部内容，文章在前 */
export function getAll() {
  return [...getPosts(), ...getNotes()];
}

/** 按标签分组统计，用于笔记索引页 */
export function groupByTag(notes) {
  const map = new Map();
  for (const n of notes) {
    for (const t of n.tags) {
      if (!map.has(t)) map.set(t, []);
      map.get(t).push(n);
    }
  }
  return [...map.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
}
