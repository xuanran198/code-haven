import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, BookOpen, Braces, Clock3, ListChecks } from "lucide-react";

import { LevelBadge } from "@/components/docs/level-badge";
import { type DocEntry, levels } from "@/lib/docs";
import { getDocContentMeta, getDocProgress, getRelatedDocs } from "@/lib/docs-meta";

function getStage(doc: DocEntry) {
  if (doc.kind !== "lesson") return levels[doc.kind];
  return doc.level ? levels[doc.level] : undefined;
}

function getLearningHint(doc: DocEntry) {
  if (doc.kind === "interview") return "先尝试独立回答，再沿关联文章回看原理和边界。";
  if (doc.kind === "source") return "先确认基础概念，再按调用链阅读实现和关键数据结构。";
  if (doc.level === "advanced") return "结合正文中的代码、流程和边界条件一起验证。";
  return "掌握本篇后，沿同一分组的上一篇和下一篇继续学习。";
}

export function DocLearningPanel({ doc }: { doc: DocEntry }) {
  const content = getDocContentMeta(doc.key);
  const progress = getDocProgress(doc);
  const stage = getStage(doc);
  const related = getRelatedDocs(doc);
  const materialSummary = content.questionCount
    ? `${content.questionCount} 道面试题`
    : `${content.codeBlockCount} 个代码块 · ${content.tableCount} 张表格`;

  return (
    <div className="mt-6 space-y-4">
      <section className="rounded-xl border bg-muted/20 p-4 sm:p-5" aria-label="文章学习信息">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold">学习信息</span>
          {stage ? <LevelBadge level={doc.kind === "lesson" ? doc.level ?? "basic" : doc.kind} /> : null}
          <Link
            href={`/docs/${doc.tech.slug}`}
            className="ml-auto text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            查看完整学习路线
          </Link>
        </div>

        <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
          <InfoItem icon={<Clock3 className="size-4" />} label="预计阅读">
            约 {content.readingMinutes} 分钟
          </InfoItem>
          <InfoItem icon={<ListChecks className="size-4" />} label="知识点">
            {content.headings.length} 个章节
          </InfoItem>
          <InfoItem icon={<Braces className="size-4" />} label="示例素材">
            {materialSummary}
          </InfoItem>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <BookOpen className="size-4" />
          <span>{doc.section.title}</span>
          <span aria-hidden>·</span>
          <span>
            学习路径第 {progress.current} / {progress.total} 篇
          </span>
          <span aria-hidden>·</span>
          <span>{getLearningHint(doc)}</span>
        </div>
      </section>

      {content.headings.length > 0 || related.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(14rem,0.72fr)]">
          {content.headings.length > 0 ? (
            <section className="rounded-xl border p-4 sm:p-5" aria-labelledby="knowledge-outline">
              <h2 id="knowledge-outline" className="flex items-center gap-2 text-sm font-semibold">
                <ListChecks className="size-4 text-muted-foreground" />
                本文知识点
              </h2>
              <ol className="mt-3 grid gap-1.5 text-sm">
                {content.headings.map((heading, index) => (
                  <li key={`${heading.id}-${index}`}>
                    <a
                      href={`#${heading.id}`}
                      className={
                        heading.level === 4
                          ? "flex gap-2 rounded-md py-1.5 pl-6 text-muted-foreground hover:bg-muted hover:text-foreground"
                          : heading.level === 3
                            ? "flex gap-2 rounded-md py-1.5 pl-4 text-muted-foreground hover:bg-muted hover:text-foreground"
                            : "flex gap-2 rounded-md py-1.5 hover:bg-muted"
                      }
                    >
                      <span className="w-5 shrink-0 text-right tabular-nums text-muted-foreground">
                        {index + 1}
                      </span>
                      <span className="min-w-0 [overflow-wrap:anywhere]">{heading.text}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {related.length > 0 ? (
            <section className="rounded-xl border p-4 sm:p-5" aria-labelledby="related-docs">
              <h2 id="related-docs" className="text-sm font-semibold">关联阅读</h2>
              <ul className="mt-3 divide-y">
                {related.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      prefetch={false}
                      className="group flex items-start gap-2 py-2.5 text-sm hover:text-foreground"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium [overflow-wrap:anywhere]">{item.title}</span>
                        <span className="mt-0.5 block line-clamp-2 text-xs text-muted-foreground">
                          {item.description}
                        </span>
                      </span>
                      <ArrowRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function InfoItem({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-2 rounded-lg border bg-background/70 px-3 py-2.5">
      <span className="mt-0.5 text-muted-foreground">{icon}</span>
      <span className="min-w-0">
        <span className="block text-xs text-muted-foreground">{label}</span>
        <span className="mt-0.5 block font-medium">{children}</span>
      </span>
    </div>
  );
}
