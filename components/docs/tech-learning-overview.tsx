import Link from "next/link";
import { ArrowRight, BookOpen, Route } from "lucide-react";

import { LevelBadge } from "@/components/docs/level-badge";
import { type DocLevel, type DocKind, type Tech, levels } from "@/lib/docs";
import { getDocContentMeta } from "@/lib/docs-meta";

type RouteKey = DocLevel | Exclude<DocKind, "lesson">;

const routeOrder: RouteKey[] = ["basic", "advanced", "source", "interview"];

export function TechLearningOverview({ tech }: { tech: Tech }) {
  const routes = routeOrder
    .flatMap((key) => {
      const sections = tech.sections.filter((section) => (section.kind ?? section.level) === key);
      const docs = sections.flatMap((section) => section.items.map((item) => ({ item, section })));
      if (docs.length === 0) return [];
      const minutes = docs.reduce(
        (total, { item, section }) =>
          total + getDocContentMeta(`${section.sourceTech ?? tech.slug}/${item.slug}`).readingMinutes,
        0
      );
      const first = docs[0];
      const firstHref = `/docs/${first.section.sourceTech ?? tech.slug}/${first.item.slug}`;
      return [{ key, docs, minutes, firstHref }];
    });

  if (routes.length === 0) return null;

  return (
    <section className="space-y-4" aria-labelledby="learning-route">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="learning-route" className="flex items-center gap-2 font-heading text-xl font-semibold">
            <Route className="size-5 text-muted-foreground" />
            学习路线
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            先完成基础，再进入进阶、源码和面试复习。每条路径都从第一篇文章开始顺序阅读。
          </p>
        </div>
        <p className="text-sm text-muted-foreground">
          {routes.reduce((total, route) => total + route.docs.length, 0)} 篇文章 · 约 {routes.reduce((total, route) => total + route.minutes, 0)} 分钟
        </p>
      </div>

      <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {routes.map((route, index) => (
          <li key={route.key} className="relative flex min-w-0 flex-col rounded-xl border bg-card p-4">
            <div className="flex items-center justify-between gap-2">
              <LevelBadge level={route.key} />
              <span className="text-xs tabular-nums text-muted-foreground">0{index + 1}</span>
            </div>
            <p className="mt-3 text-sm font-medium">{levels[route.key].description}</p>
            <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <BookOpen className="size-3.5" />
                {route.docs.length} 篇
              </span>
              <span>约 {route.minutes} 分钟</span>
            </div>
            <Link
              href={route.firstHref}
              prefetch={false}
              className="group mt-4 inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
            >
              从这里开始
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
