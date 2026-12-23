import Link from "next/link";
import {
  ArrowRight,
  Binary,
  BookOpen,
  Code2,
  MessageCircleQuestion,
  Route,
} from "lucide-react";
import { cn } from "cn";

import { getDoc } from "@/lib/docs";
import { getDocContentMeta } from "@/lib/docs-meta";
import {
  frontendInterviewTracks,
  resolveInterviewDocs,
  type FrontendInterviewTrack,
} from "@/lib/frontend-interview";

const ICONS = {
  book: BookOpen,
  message: MessageCircleQuestion,
  route: Route,
  code: Code2,
  binary: Binary,
} as const;

const ACCENTS = {
  blue: {
    icon: "bg-blue-500/10 text-blue-700 dark:text-blue-300",
    number: "text-blue-600 dark:text-blue-300",
    line: "bg-blue-500",
  },
  orange: {
    icon: "bg-orange-500/10 text-orange-700 dark:text-orange-300",
    number: "text-orange-600 dark:text-orange-300",
    line: "bg-orange-500",
  },
  violet: {
    icon: "bg-violet-500/10 text-violet-700 dark:text-violet-300",
    number: "text-violet-600 dark:text-violet-300",
    line: "bg-violet-500",
  },
  emerald: {
    icon: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    number: "text-emerald-600 dark:text-emerald-300",
    line: "bg-emerald-500",
  },
  rose: {
    icon: "bg-rose-500/10 text-rose-700 dark:text-rose-300",
    number: "text-rose-600 dark:text-rose-300",
    line: "bg-rose-500",
  },
} as const;

function getUniqueDocs() {
  const docs = frontendInterviewTracks.flatMap((track) => resolveInterviewDocs(track, getDoc));
  return [...new Map(docs.map((doc) => [doc.key, doc])).values()];
}

function getQuestionCount(docs: ReturnType<typeof getUniqueDocs>) {
  return docs.reduce(
    (total, doc) => total + getDocContentMeta(doc.key).questionCount,
    0
  );
}

export function FrontendInterviewHub() {
  const uniqueDocs = getUniqueDocs();
  const questionCount = getQuestionCount(uniqueDocs);
  const techCount = new Set(uniqueDocs.map((doc) => doc.tech.slug)).size;

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <section className="relative overflow-hidden rounded-3xl bg-zinc-950 px-6 py-8 text-zinc-50 shadow-sm sm:px-10 sm:py-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-32 size-96 rounded-full bg-blue-500/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 left-1/3 size-96 rounded-full bg-violet-500/15 blur-3xl"
        />
        <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:items-end">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-zinc-400">
              Frontend interview playbook
            </p>
            <h1 className="max-w-2xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              前端八股文
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg">
              从知识点理解开始，经过高频问答、真实场景和手写实现，最后用算法训练表达与边界意识。
              每个入口都回到现有技术文档，适合按面试阶段快速复习。
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="#knowledge"
                className="inline-flex items-center gap-2 rounded-md bg-zinc-50 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
              >
                从知识点开始
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="#questions"
                className="inline-flex items-center gap-2 rounded-md border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:bg-zinc-900"
              >
                直接开始自测
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:max-w-md lg:justify-self-end">
            <Stat value="5" label="复习路径" />
            <Stat value={String(uniqueDocs.length)} label="篇专题入口" />
            <Stat value={questionCount > 0 ? String(questionCount) : "—"} label="道可展开题" />
            <Stat value={String(techCount)} label="技术域" />
          </div>
        </div>
      </section>

      <nav
        aria-label="面试内容分类"
        className="sticky top-14 z-20 -mx-4 mt-6 overflow-x-auto border-y bg-background/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-xl sm:border sm:px-3"
      >
        <div className="flex min-w-max gap-2">
          {frontendInterviewTracks.map((track) => (
            <a
              key={track.id}
              href={`#${track.id}`}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {track.title}
            </a>
          ))}
        </div>
      </nav>

      <div className="mt-10 space-y-16 sm:mt-14 sm:space-y-20">
        {frontendInterviewTracks.map((track) => (
          <TrackSection key={track.id} track={track} />
        ))}
      </div>

      <section className="mt-16 rounded-2xl border bg-muted/30 p-6 sm:mt-20 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">需要完整知识库时</p>
            <h2 className="mt-1 font-heading text-2xl font-semibold tracking-tight">
              回到技术文档，按主题深入阅读
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              八股入口帮助你确定复习任务，技术文档保留完整的原理、源码和实践内容。
            </p>
          </div>
          <Link
            href="/docs"
            className="inline-flex shrink-0 items-center gap-2 rounded-md border bg-background px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
          >
            浏览全部文档
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-4">
      <p className="font-heading text-2xl font-semibold tabular-nums text-zinc-50">{value}</p>
      <p className="mt-1 text-xs text-zinc-400">{label}</p>
    </div>
  );
}

function TrackSection({ track }: { track: FrontendInterviewTrack }) {
  const Icon = ICONS[track.icon];
  const accent = ACCENTS[track.accent];
  const docs = resolveInterviewDocs(track, getDoc);

  return (
    <section id={track.id} className="scroll-mt-24">
      <div className="mb-6 flex items-start gap-4 sm:mb-8">
        <div className={cn("flex size-11 shrink-0 items-center justify-center rounded-xl", accent.icon)}>
          <Icon className="size-5" />
        </div>
        <div className="min-w-0">
          <p className={cn("text-xs font-semibold uppercase tracking-[0.18em]", accent.number)}>
            {track.index} / {track.eyebrow}
          </p>
          <h2 className="mt-1 font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
            {track.title}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
            {track.description}
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {docs.map((doc) => {
          const meta = getDocContentMeta(doc.key);
          return (
            <Link
              key={doc.key}
              href={doc.href}
              className="group relative flex min-h-44 flex-col rounded-xl border bg-card p-5 transition-colors hover:border-foreground/25 hover:bg-muted/30"
            >
              <span className={cn("absolute inset-x-5 top-0 h-0.5 rounded-full opacity-70", accent.line)} />
              <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
                <span>{doc.tech.title}</span>
                {doc.kind === "interview" ? (
                  <span className="rounded-full bg-orange-500/10 px-2 py-0.5 text-orange-700 dark:text-orange-300">
                    面试
                  </span>
                ) : null}
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold tracking-tight group-hover:underline group-hover:underline-offset-4">
                {doc.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
                {doc.description}
              </p>
              <div className="mt-auto flex items-center gap-3 pt-4 text-xs text-muted-foreground">
                {meta.questionCount > 0 ? <span>{meta.questionCount} 道题</span> : null}
                <span>约 {meta.readingMinutes} 分钟</span>
                <ArrowRight className="ml-auto size-4 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
