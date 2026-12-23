import type { DocEntry } from "@/lib/docs";

export type FrontendInterviewTrack = {
  id: "knowledge" | "questions" | "scenarios" | "handwritten" | "algorithms";
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  accent: "blue" | "orange" | "violet" | "emerald" | "rose";
  icon: "book" | "message" | "route" | "code" | "binary";
  keys: string[];
};

/**
 * 面试入口只负责组织阅读顺序，正文继续复用技术文档中的原文章。
 * 同一篇文档可以出现在多个面试场景里，方便从不同任务进入同一份知识。
 */
export const frontendInterviewTracks: FrontendInterviewTrack[] = [
  {
    id: "knowledge",
    index: "01",
    eyebrow: "建立底层心智模型",
    title: "知识点文档",
    description: "先把语言、浏览器、样式、框架和工程化的基础概念串起来，再开始刷题。",
    accent: "blue",
    icon: "book",
    keys: [
      "javascript/variables-and-scope",
      "javascript/functions-and-closures",
      "javascript/promise",
      "javascript/browser-rendering",
      "css/fundamentals",
      "react/mental-model",
      "typescript/basic-types",
      "engineering/engineering-map",
    ],
  },
  {
    id: "questions",
    index: "02",
    eyebrow: "按主题自测",
    title: "高频面试题",
    description: "用问题检验理解程度，答案里保留了追问方向和回到知识点的入口。",
    accent: "orange",
    icon: "message",
    keys: [
      "javascript/interview-basics",
      "javascript/interview-core",
      "javascript/interview-async",
      "javascript/interview-browser",
      "javascript/interview-browser-source",
      "react/interview-react-core",
      "react/interview-react-hooks",
      "react/interview-react-performance",
      "vue/interview-vue-core",
      "css/interview-css",
      "typescript/interview-ts-basics",
      "network/interview-network-basics",
    ],
  },
  {
    id: "scenarios",
    index: "03",
    eyebrow: "从现象推到方案",
    title: "场景题",
    description: "围绕性能、稳定性、竞态、发布和安全问题组织回答，练习先澄清目标，再给排查和取舍。",
    accent: "violet",
    icon: "route",
    keys: [
      "javascript/interview-scenarios",
      "javascript/interview-browser",
      "react/interview-react-performance",
      "engineering/interview-optimization",
      "network/interview-network-practice",
      "web-security/interview-web-security",
      "observability/interview-monitoring",
      "nextjs/interview-next-cache",
    ],
  },
  {
    id: "handwritten",
    index: "04",
    eyebrow: "把原理写出来",
    title: "手写题",
    description: "从 JavaScript 基础实现，到框架、工程化和异步控制，按难度逐步增加约束。",
    accent: "emerald",
    icon: "code",
    keys: [
      "javascript/handwritten-basics",
      "javascript/handwritten-promise",
      "javascript/handwritten-utils",
      "react/interview-react-coding",
      "vue/interview-vue-coding",
      "engineering/interview-coding",
      "nextjs/interview-next-coding",
    ],
  },
  {
    id: "algorithms",
    index: "05",
    eyebrow: "训练抽象和复杂度",
    title: "算法与数据结构",
    description: "按线性结构、树图、算法范式和前端应用来刷，回答时同时说明思路、复杂度和边界。",
    accent: "rose",
    icon: "binary",
    keys: [
      "algorithms/interview-algo-linear",
      "algorithms/interview-algo-tree",
      "algorithms/interview-algo-paradigms",
      "algorithms/interview-algo-source",
      "algorithms/frontend-algorithms",
      "algorithms/binary-search",
      "algorithms/dynamic-programming",
    ],
  },
];

export function resolveInterviewDocs(
  track: FrontendInterviewTrack,
  getDoc: (key: string) => DocEntry | undefined
) {
  return track.keys
    .map((key) => getDoc(key))
    .filter((doc): doc is DocEntry => Boolean(doc));
}
