import { type DocEntry, allDocs } from "@/lib/docs";
import docsMetaJson from "@/lib/generated/docs-meta.json";

// 由 scripts/build-search-index.mjs 生成（pnpm dev / build 前自动运行）
export type DocHeading = {
  id: string;
  text: string;
  level: 2 | 3 | 4;
};

export type DocContentMeta = {
  headings: DocHeading[];
  related: string[];
  wordCount: number;
  readingMinutes: number;
  codeBlockCount: number;
  tableCount: number;
  questionCount: number;
};

type GeneratedDocMeta = {
  lastUpdated?: string;
  content?: Partial<DocContentMeta>;
};

const docsMeta = docsMetaJson as Record<string, GeneratedDocMeta>;

/** 文档的最后更新时间（ISO 字符串），key 是「技术/文档」 */
export function getLastUpdated(key: string): string | undefined {
  return docsMeta[key]?.lastUpdated;
}

const emptyContentMeta: DocContentMeta = {
  headings: [],
  related: [],
  wordCount: 0,
  readingMinutes: 1,
  codeBlockCount: 0,
  tableCount: 0,
  questionCount: 0,
};

/** 由 MDX 正文自动生成的章节和阅读统计。旧索引缺少字段时使用空值。 */
export function getDocContentMeta(key: string): DocContentMeta {
  const content = docsMeta[key]?.content;
  return {
    ...emptyContentMeta,
    ...content,
    headings: content?.headings ?? emptyContentMeta.headings,
    related: content?.related ?? emptyContentMeta.related,
  };
}

export type RecentDoc = { doc: DocEntry; lastUpdated: string };

/** 最近更新的文档，按时间倒序 */
export function getRecentDocs(limit = 5): RecentDoc[] {
  return allDocs
    .map((doc) => ({ doc, lastUpdated: getLastUpdated(doc.key) }))
    .filter((item): item is RecentDoc => Boolean(item.lastUpdated))
    .sort((a, b) => Date.parse(b.lastUpdated) - Date.parse(a.lastUpdated))
    .slice(0, limit);
}
