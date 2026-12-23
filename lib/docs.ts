// 导航按「方向 → 技术 → 分组 → 文档」展示。sourceTech 保留旧文章的目录和地址。
// 此文件还会被索引脚本直接导入，保持无运行时依赖。

export type DocMeta = {
  /** 文件名（不含 .mdx），也是地址最后一段 */
  slug: string;
  title: string;
  description: string;
};

export type DocLevel = "basic" | "advanced";
export type DocKind = "lesson" | "source" | "interview";
export type NavGroup = DocLevel | Exclude<DocKind, "lesson">;

export const levels: Record<NavGroup, { title: string; description: string }> = {
  basic: { title: "基础", description: "从核心概念和常见用法开始。" },
  advanced: { title: "进阶", description: "深入理解实现原理、边界条件和实践中的取舍。" },
  source: { title: "源码", description: "对照源码，追踪关键数据和执行流程。" },
  interview: { title: "面试", description: "按主题自测，回到相关知识点复习。" },
};

export type DocSection = {
  title: string;
  level?: DocLevel;
  kind?: Exclude<DocKind, "lesson">;
  sourceTech?: string;
  items: DocMeta[];
};

export type CategoryId =
  | "frontend"
  | "language"
  | "cs"
  | "backend"
  | "devops"
  | "ai";

export type Category = {
  id: CategoryId;
  title: string;
  description: string;
};

export type Tech = {
  /** 技术概览地址，默认也用作文章目录名 */
  slug: string;
  title: string;
  description: string;
  category: CategoryId;
  /** 徽章上的文字，2～4 个字符 */
  badge: string;
  /** 徽章的 Tailwind 颜色类 */
  color: string;
  sections: DocSection[];
};

export type DocEntry = DocMeta & {
  /** <技术>/<文档>，搜索索引和更新时间都用它做键 */
  key: string;
  href: string;
  tech: Tech;
  section: DocSection;
  level?: DocLevel;
  kind: DocKind;
};

export const categories: Category[] = [
  { id: "language", title: "编程语言", description: "语法、运行机制与类型系统" },
  { id: "frontend", title: "Web 前端", description: "浏览器、页面渲染与框架" },
  { id: "cs", title: "计算机基础", description: "计算机网络、数据结构和算法等通用基础" },
  { id: "backend", title: "后端", description: "服务端、数据库和接口" },
  { id: "devops", title: "DevOps / 工具", description: "版本控制、交付自动化、云原生与生产运维" },
  { id: "ai", title: "AI", description: "提示词、Agent 和大模型应用" },
];

export const techs: Tech[] = [
  // ---------- 前端 ----------
  {
    slug: "browser",
    title: "浏览器",
    description: "DOM、事件、页面渲染、存储与 Web API。",
    category: "frontend",
    badge: "Web",
    color: "bg-emerald-600 text-white",
    sections: [
      {
        title: "浏览器基础",
        sourceTech: "javascript",
        level: "basic",
        items: [
          {
            slug: "dom",
            title: "DOM 操作",
            description: "查找、修改、创建和删除元素，节点遍历、property 和 attribute、尺寸和位置。",
          },
          {
            slug: "events",
            title: "事件",
            description: "事件监听、冒泡和委托，键盘和输入法、指针和焦点事件，自定义事件和 EventTarget。",
          },
          {
            slug: "bom",
            title: "BOM：window、location 和 history",
            description: "window、location、history、navigator，前端路由原理和页面生命周期。",
          },
          {
            slug: "fetch",
            title: "网络请求",
            description: "用 fetch 发请求、处理响应和错误，请求选项、进度、重试和去重，和 axios 的对比。",
          },
          {
            slug: "storage",
            title: "本地存储",
            description: "localStorage、sessionStorage 和 Cookie，过期封装、跨标签页通信、容量和清除策略。",
          },
        ],
      },
      {
        title: "浏览器进阶",
        sourceTech: "javascript",
        level: "advanced",
        items: [
          {
            slug: "browser-architecture",
            title: "浏览器的多进程架构",
            description: "浏览器进程、渲染进程、GPU 进程，站点隔离和渲染进程里的线程。",
          },
          {
            slug: "browser-v8-engine",
            title: "浏览器中的 V8 引擎",
            description: "连接 Chrome 多进程架构、渲染进程、Blink 宿主对象、V8 执行管线、Worker、微任务、JIT 和内存排查。",
          },
          {
            slug: "browser-rendering",
            title: "浏览器渲染原理",
            description: "完整的渲染流水线、分层和合成、重排重绘、关键渲染路径优化。",
          },
          {
            slug: "devtools-and-performance",
            title: "浏览器 DevTools 使用与性能分析",
            description: "Elements、Console、Sources、Network、Performance、Memory、Application、Security、Lighthouse 和常用排查流程。",
          },
          {
            slug: "event-loop-spec",
            title: "事件循环的规范细节",
            description: "任务来源、微任务检查点、渲染时机，以及 Promise 和 await 的微任务轮次。",
          },
          {
            slug: "raf-and-idle",
            title: "requestAnimationFrame 和空闲调度",
            description: "用 rAF 做动画、requestIdleCallback，以及拆分长任务。",
          },
          {
            slug: "observers",
            title: "几个 Observer",
            description: "IntersectionObserver、ResizeObserver、MutationObserver 的用法和场景。",
          },
          {
            slug: "web-worker",
            title: "Web Worker",
            description: "把耗时计算放到另一个线程，通信、数据传递和几种 Worker。",
          },
          {
            slug: "shared-memory",
            title: "SharedArrayBuffer 和 Atomics",
            description: "共享内存、跨源隔离、原子操作、锁和环形缓冲区。",
          },
          {
            slug: "realtime",
            title: "实时通信：轮询、SSE 和 WebSocket",
            description: "轮询、SSE、流式读取和 WebSocket，以及心跳、重连和选型。",
          },
          {
            slug: "frontend-routing",
            title: "前端路由",
            description: "路径匹配和优先级、守卫和重定向、懒加载、竞态、滚动恢复、焦点、Navigation API 和服务器配置。",
          },
          {
            slug: "indexeddb",
            title: "IndexedDB",
            description: "数据库、对象仓库、索引、事务和游标，以及 Promise 封装。",
          },
          {
            slug: "clipboard-and-drag",
            title: "剪贴板和拖拽",
            description: "Clipboard API、复制粘贴事件，原生拖拽和用指针事件实现拖动。",
          },
          {
            slug: "service-worker",
            title: "Service Worker 和离线缓存",
            description: "生命周期、缓存策略、版本更新和离线访问。",
          },
          {
            slug: "web-components",
            title: "Web Components",
            description: "自定义元素、Shadow DOM、插槽和样式隔离。",
          },
          {
            slug: "canvas",
            title: "Canvas 绘图",
            description: "高清屏适配、绘图 API、动画、像素处理、导出图片和点击检测。",
          },
        ],
      },
      {
        title: "浏览器源码解析",
        sourceTech: "javascript",
        kind: "source",
        level: "advanced",
        items: [
          {
            slug: "source-browser-navigation",
            title: "导航与文档加载流水线",
            description: "从地址解析、网络请求到 RenderFrameHost 提交，串起进程切换、同文档导航、历史记录和 BFCache。",
          },
          {
            slug: "source-browser-renderer",
            title: "渲染器：从 DOM 到合成帧",
            description: "解析、样式计算、LayoutNG、绘制记录、分层、光栅化和合成，以及失效区域如何传播。",
          },
          {
            slug: "source-browser-event-loop",
            title: "渲染进程的调度与事件循环",
            description: "任务队列、微任务检查点、输入优先级、VSync、requestAnimationFrame 和 Observer 的调度关系。",
          },
          {
            slug: "source-browser-v8",
            title: "浏览器与 V8 的嵌入和执行源码",
            description: "从 Chromium Blink binding、V8 Isolate 和 Context 追到字节码、JIT、GC 与宿主调度边界。",
          },
        ],
      },
      {
        title: "面试题",
        sourceTech: "javascript",
        kind: "interview",
        items: [
          {
            slug: "interview-browser-source",
            title: "浏览器架构、渲染和调度",
            description: "浏览器进程、导航、渲染流水线、合成线程、事件循环和性能排查的高频题。",
          },
          {
            slug: "interview-browser-v8",
            title: "浏览器与 V8 引擎面试题",
            description: "V8 与 Blink 边界、Isolate、JIT、微任务、垃圾回收、DOM 内存和卡顿排查。",
          },
          {
            slug: "interview-scenarios",
            title: "前端场景题：性能、稳定性与发布",
            description: "用首屏变慢、请求竞态、大列表、白屏、分片上传和 chunk 404 练习完整的问题拆解与回答路径。",
          },
        ],
      },
    ],
  },
  {
    slug: "react",
    title: "React",
    description: "用一条短路径掌握 React：从 UI 心智模型、Hooks 和状态流，到 Fiber、调度、Reconciliation 与 Commit 源码。",
    category: "frontend",
    badge: "Re",
    color: "bg-sky-500 text-white",
    sections: [
      {
        title: "学习路线",
        level: "basic",
        items: [
          {
            slug: "learning-path",
            title: "React 学习路线",
            description: "用一次更新串起组件、状态、渲染、协调和提交，给出适合快速入门与源码进阶的阅读顺序。",
          },
          {
            slug: "react-map",
            title: "React 知识地图与速查表",
            description: "把 React API、运行时、React DOM、工程实践和源码模块放到一张地图里，按问题快速定位。",
          },
        ],
      },
      {
        title: "核心基础",
        level: "basic",
        items: [
          {
            slug: "mental-model",
            title: "React 的心智模型",
            description: "UI 是 state 的函数，组件、元素、渲染和提交各自做什么。",
          },
          {
            slug: "jsx-and-components",
            title: "JSX 与组件",
            description: "JSX、函数组件、props、组合和组件边界，写出可复用的 UI。",
          },
          {
            slug: "props-state-events",
            title: "Props、State 和事件",
            description: "单向数据流、state 快照、事件处理和批量更新。",
          },
          {
            slug: "lists-forms",
            title: "列表、Key 和表单",
            description: "列表渲染的身份问题、稳定 key，以及受控表单的最小模式。",
          },
          {
            slug: "composition-and-reuse",
            title: "组合、插槽与复用边界",
            description: "children、render prop、组合组件和高阶组件，理解复用逻辑的不同层次。",
          },
          {
            slug: "purity-immutability",
            title: "纯函数、不可变数据与状态更新",
            description: "为什么 React 要求 render 纯净，如何安全更新对象、数组和嵌套状态。",
          },
          {
            slug: "conditional-rendering",
            title: "条件渲染与组件身份",
            description: "条件、短路、空值、位置和 key 如何共同决定组件是否保留状态。",
          },
          {
            slug: "forms-patterns",
            title: "表单模式与校验",
            description: "受控、非受控、字段状态、提交、校验、文件和动态字段的完整模式。",
          },
        ],
      },
      {
        title: "Hooks 与状态",
        level: "basic",
        items: [
          {
            slug: "use-state-reducer",
            title: "useState 和 useReducer",
            description: "状态更新队列、函数式更新、惰性初始化和 reducer 的取舍。",
          },
          {
            slug: "use-effect",
            title: "useEffect",
            description: "副作用、依赖数组、清理函数和常见问题。",
          },
          {
            slug: "use-ref-memo",
            title: "useRef、useMemo 和 useCallback",
            description: "保存可变值、缓存计算结果和稳定函数引用，理解何时值得优化。",
          },
          {
            slug: "context-custom-hooks",
            title: "Context 与自定义 Hook",
            description: "共享状态、订阅边界和自定义 Hook 的组合方式。",
          },
          {
            slug: "state-structure",
            title: "状态结构与派生数据",
            description: "选择最小状态、避免重复存储、处理对象数组和复杂状态的建模方法。",
          },
          {
            slug: "sharing-state",
            title: "状态提升、状态同步与重置",
            description: "多个组件共享状态、同步更新、重置状态和保留状态的设计方法。",
          },
          {
            slug: "rules-of-hooks",
            title: "Hooks 规则与闭包陷阱",
            description: "调用顺序、依赖数组、陈旧闭包、稳定引用和 ESLint 规则背后的原因。",
          },
          {
            slug: "use-layout-effect",
            title: "useLayoutEffect 与布局同步",
            description: "DOM 更新后的同步读取、测量、修正和与 useEffect 的时机差异。",
          },
          {
            slug: "use-id",
            title: "useId 与可访问性标识",
            description: "生成稳定关联 id，处理 label、输入框和服务端渲染中的一致性。",
          },
          {
            slug: "use-imperative-handle",
            title: "useImperativeHandle 与命令式接口",
            description: "暴露聚焦、滚动和媒体控制等有限命令式能力，保持组件边界清晰。",
          },
          {
            slug: "use-sync-external-store",
            title: "useSyncExternalStore 与外部状态",
            description: "安全订阅浏览器 API、缓存和外部 store，理解快照与并发渲染的一致性。",
          },
          {
            slug: "use-transition-deferred",
            title: "useTransition 与 useDeferredValue",
            description: "把更新分成紧急和非紧急两类，保持输入响应并延后昂贵计算。",
          },
        ],
      },
      {
        title: "渲染与实践",
        level: "advanced",
        items: [
          {
            slug: "render-and-commit",
            title: "渲染、提交和批量更新",
            description: "一次更新如何经过 trigger、render、commit，以及为什么 render 必须保持纯净。",
          },
          {
            slug: "suspense-and-transitions",
            title: "Transition、Suspense 和异步 UI",
            description: "区分紧急更新与非紧急更新，让异步内容有可控的加载体验。",
          },
          {
            slug: "performance-debugging",
            title: "性能优化和调试",
            description: "用 Profiler 定位瓶颈，合理使用 memo、缓存和列表虚拟化。",
          },
          {
            slug: "react-dom-api",
            title: "React DOM API：createRoot、Portal 与 flushSync",
            description: "根节点、Portal、hydrateRoot、flushSync 和客户端入口的使用边界。",
          },
          {
            slug: "update-queue-batching",
            title: "更新队列、批量更新与 flushSync",
            description: "setState 如何排队、合并和按优先级处理，以及何时需要同步刷新。",
          },
          {
            slug: "strict-mode",
            title: "Strict Mode 与开发期检查",
            description: "双重调用、effect 重放、弃用 API 检查和为什么开发环境行为不同。",
          },
          {
            slug: "events",
            title: "React 事件系统",
            description: "事件委托、合成事件、冒泡捕获、事件优先级和与原生事件的边界。",
          },
          {
            slug: "portals",
            title: "Portal 与跨 DOM 容器渲染",
            description: "弹窗、浮层和焦点管理，理解 Portal 的 DOM 位置与 React 树位置。",
          },
          {
            slug: "error-boundaries",
            title: "错误边界与故障隔离",
            description: "捕获渲染错误、展示降级 UI、记录错误和处理事件与异步错误的边界。",
          },
          {
            slug: "hydration",
            title: "SSR、Hydration 与一致性",
            description: "服务端 HTML 如何接管为可交互 UI，常见不一致来源和排查顺序。",
          },
          {
            slug: "server-components",
            title: "React Server Components 基础",
            description: "服务端组件、客户端组件、模块边界、序列化和数据流的基本模型。",
          },
          {
            slug: "react-compiler",
            title: "React Compiler 与自动优化",
            description: "编译器如何识别纯组件和稳定值，手写 memo 与编译优化的关系。",
          },
        ],
      },
      {
        title: "现代 API 与兼容能力",
        level: "advanced",
        items: [
          {
            slug: "react-modern-apis",
            title: "React 19+ 现代 API 速查",
            description: "use、useActionState、useOptimistic、useFormStatus、useEffectEvent、cache 和 ViewTransition 的定位与边界。",
          },
          {
            slug: "class-components",
            title: "Class Component 与生命周期",
            description: "类组件、setState、生命周期、PureComponent、错误边界和现代项目中的兼容边界。",
          },
        ],
      },
      {
        title: "工程实践",
        level: "advanced",
        items: [
          {
            slug: "memoization-strategy",
            title: "memo、useMemo 与 useCallback 的策略",
            description: "从数据流和测量结果出发，决定是否缓存、缓存什么以及如何避免过度优化。",
          },
          {
            slug: "testing",
            title: "React 测试方法",
            description: "组件测试、用户行为、异步状态、Mock、快照和可维护测试边界。",
          },
          {
            slug: "accessibility",
            title: "React 可访问性",
            description: "语义 HTML、键盘操作、焦点、表单标签、ARIA 和动态内容公告。",
          },
          {
            slug: "architecture-patterns",
            title: "React 组件架构模式",
            description: "容器与展示、复合组件、状态 reducer、依赖注入和 feature 边界。",
          },
          {
            slug: "state-management",
            title: "状态管理选型",
            description: "局部 state、Context、外部 store、服务端缓存和 URL 状态的边界。",
          },
          {
            slug: "debugging",
            title: "React 调试排错清单",
            description: "白屏、无限渲染、状态丢失、effect 重复、hydration 错误和性能问题的排查路径。",
          },
        ],
      },
      {
        title: "React 生态与状态管理",
        level: "advanced",
        items: [
          {
            slug: "react-ecosystem-map",
            title: "React 生态与状态管理地图",
            description: "区分 UI 状态、客户端状态、服务端缓存、URL 状态和表单状态，建立 Redux、Zustand、Jotai、TanStack Query 等工具的选型边界。",
          },
          {
            slug: "redux-and-redux-toolkit",
            title: "Redux 与 Redux Toolkit",
            description: "Store、reducer、action、middleware、Immer、slice、RTK Query 和大型应用状态分层。",
          },
          {
            slug: "zustand-state",
            title: "Zustand 状态管理",
            description: "基于外部 store 的 selector、订阅、浅比较、中间件、持久化和 React 并发安全边界。",
          },
          {
            slug: "jotai-state",
            title: "Jotai 原子状态",
            description: "atom、派生 atom、异步 atom、依赖图、Provider 隔离和组件级订阅粒度。",
          },
          {
            slug: "tanstack-query",
            title: "TanStack Query 服务端状态",
            description: "Query、Mutation、缓存键、失效、observer、后台刷新、乐观更新和请求竞态。",
          },
          {
            slug: "react-router",
            title: "React Router 与数据路由",
            description: "路由匹配、loader、action、navigation state、嵌套数据、错误边界和懒加载。",
          },
          {
            slug: "react-hook-form",
            title: "React Hook Form 表单状态",
            description: "非受控输入、注册、字段订阅、校验 resolver、Field Array 和表单性能。",
          },
          {
            slug: "mobx-react",
            title: "MobX 与 React 集成",
            description: "observable、action、computed、reaction、自动追踪和 observer 组件更新边界。",
          },
          {
            slug: "react-testing-library",
            title: "React Testing Library 实践",
            description: "用户行为查询、act、异步等待、Provider 包装、Mock 边界和可维护组件测试。",
          },
        ],
      },
      {
        title: "源码原理",
        kind: "source",
        level: "advanced",
        items: [
          {
            slug: "source-architecture",
            title: "React 源码总览：从入口到 commit",
            description: "从 react、react-dom 到 reconciler 和 scheduler，建立源码阅读地图。",
          },
          {
            slug: "source-fiber",
            title: "Fiber 树和双缓冲",
            description: "Fiber 节点保存什么，current 与 workInProgress 如何支持可中断渲染。",
          },
          {
            slug: "source-reconciliation",
            title: "Reconciliation：Diff、Key 与复用",
            description: "React 如何比较新旧子树，为什么 key 决定组件身份和状态是否保留。",
          },
          {
            slug: "source-hooks",
            title: "Hooks 的实现：链表、Dispatcher 与更新队列",
            description: "Hooks 为什么不能写在条件分支里，以及一次 setState 如何进入下一次 render。",
          },
          {
            slug: "source-scheduler-lanes",
            title: "Scheduler 与 Lanes：更新如何被调度",
            description: "协作式调度、优先级 lane 和可中断 render 的关系。",
          },
          {
            slug: "source-commit",
            title: "Commit 阶段：DOM 变更与 Effects",
            description: "Fiber 标记如何转成宿主变更，ref、layout effect 和 passive effect 何时执行。",
          },
          {
            slug: "source-create-element",
            title: "JSX、createElement 与 element 对象",
            description: "JSX 转换、element 的 type、props、key、ref 和开发期冻结。",
          },
          {
            slug: "source-work-loop",
            title: "Work Loop：beginWork、completeWork 与遍历",
            description: "Fiber 工作单元如何进入、完成和切换，递归模型如何变成可暂停循环。",
          },
          {
            slug: "source-update-queue",
            title: "Update Queue：状态更新如何排队",
            description: "update、共享队列、base state、函数式 action 和不同优先级的跳过与重放。",
          },
          {
            slug: "source-context",
            title: "Context 源码：Provider、读取与传播",
            description: "Context value 如何保存，消费者如何建立依赖，Provider 变化如何传播到子树。",
          },
          {
            slug: "source-events",
            title: "事件系统源码：委托、插件与优先级",
            description: "根容器监听、事件提取、合成事件对象、传播路径和事件优先级。",
          },
          {
            slug: "source-effects",
            title: "Effects 源码：依赖比较与执行队列",
            description: "Hook effect 如何记录、比较依赖、标记 Fiber，并在提交后执行清理和创建。",
          },
          {
            slug: "source-suspense",
            title: "Suspense 源码：挂起、重试与边界",
            description: "Thenable、Suspense 边界、fallback、ping 和挂起子树的恢复路径。",
          },
          {
            slug: "source-error-boundary",
            title: "错误边界源码：捕获、卸载与恢复",
            description: "渲染错误如何沿 Fiber 向上寻找边界，如何生成捕获更新并显示降级 UI。",
          },
          {
            slug: "source-dom-host-config",
            title: "React DOM Host Config：Fiber 如何连接浏览器",
            description: "宿主配置、实例创建、属性更新、文本节点、事件和 commit 的 DOM 适配层。",
          },
          {
            slug: "source-hydration",
            title: "Hydration 源码：服务端树如何接管",
            description: "服务端 DOM 与 Fiber 对齐、可恢复错误、插入缺失节点和事件接管。",
          },
          {
            slug: "source-server-components",
            title: "Server Components 源码：Flight 与模块引用",
            description: "服务端输出、客户端模块引用、序列化协议和客户端恢复组件树的基本链路。",
          },
          {
            slug: "source-mini-react",
            title: "手写 Mini React：从 element 到 Hooks",
            description: "分阶段实现 createElement、Fiber、协调、commit、useState 和调度器。",
          },
          {
            slug: "source-redux",
            title: "Redux 源码：Store、Dispatch 与 Middleware",
            description: "createStore、订阅快照、dispatch 约束、中间件组合和 reducer 替换的实现链路。",
          },
          {
            slug: "source-zustand",
            title: "Zustand 源码：外部 Store 与 React 订阅",
            description: "createStore、监听器、selector、useSyncExternalStore 和中间件包装的调用链。",
          },
          {
            slug: "source-jotai",
            title: "Jotai 源码：Atom 依赖图与异步状态",
            description: "atom 状态节点、依赖传播、挂载卸载、读写函数和 Promise 状态的实现模型。",
          },
          {
            slug: "source-tanstack-query",
            title: "TanStack Query 源码：QueryCache 与 Observer",
            description: "Query、QueryCache、QueryObserver、notifyManager、失效和后台重新获取。",
          },
          {
            slug: "source-react-router",
            title: "React Router 源码：匹配器与数据路由",
            description: "路由树展开、分支排名、匹配参数、loader/action 调度和导航状态更新。",
          },
          {
            slug: "source-react-hook-form",
            title: "React Hook Form 源码：字段注册与订阅",
            description: "字段 registry、表单控制器、Subject 通知、proxy formState 和校验触发。",
          },
          {
            slug: "source-mobx-react",
            title: "MobX React 源码：Reaction 与 observer",
            description: "可观察对象、Reaction 追踪、组件渲染订阅和批量更新的集成边界。",
          },
          {
            slug: "source-react-testing-library",
            title: "React Testing Library 源码：查询与 act",
            description: "DOM 查询优先级、waitFor 重试、act 封装和测试库如何保持用户行为边界。",
          },
        ],
      },
      {
        title: "面试速查",
        kind: "interview",
        items: [
          {
            slug: "interview-react-core",
            title: "React 核心面试题",
            description: "组件、状态、Hooks、key、受控组件和性能优化的高频问法。",
          },
          {
            slug: "interview-react-source",
            title: "React 源码与性能面试题",
            description: "Fiber、Reconciliation、Lanes、Commit 和渲染性能的高频问法。",
          },
          {
            slug: "interview-react-hooks",
            title: "React Hooks 面试题",
            description: "Hooks 规则、闭包、依赖、useMemo、useEffect、Context 和外部 store。",
          },
          {
            slug: "interview-react-rendering",
            title: "React 渲染与并发面试题",
            description: "render、commit、batching、key、Strict Mode、Suspense、Transition 和 Hydration。",
          },
          {
            slug: "interview-react-performance",
            title: "React 性能面试题",
            description: "重复渲染、memo、Profiler、列表优化、状态切分和性能定位。",
          },
          {
            slug: "interview-react-coding",
            title: "React 手写与场景题",
            description: "手写 Hooks、受控组件、发布订阅、状态容器、异步请求和组件设计。",
          },
          {
            slug: "interview-react-output",
            title: "React 看代码说输出",
            description: "state 快照、批量更新、effect 顺序、闭包和 key 导致的状态变化题。",
          },
          {
            slug: "interview-react-ecosystem",
            title: "React 生态与状态管理面试题",
            description: "Redux、Zustand、Jotai、TanStack Query、React Router、React Hook Form 和外部 store 高频题。",
          },
        ],
      },
    ],
  },
  {
    slug: "react-native",
    title: "React Native",
    description: "用 React 构建原生移动应用，从组件、布局和平台 API 到新架构、性能、原生扩展与发布。",
    category: "frontend",
    badge: "RN",
    color: "bg-cyan-600 text-white",
    sections: [
      {
        title: "学习路线",
        level: "basic",
        items: [
          {
            slug: "learning-path",
            title: "React Native 学习路线",
            description: "从组件和布局开始，经过导航、数据、平台 API、性能和原生扩展，给出每阶段的完成标准。",
          },
        ],
      },
      {
        title: "开发环境与基础",
        level: "basic",
        items: [
          {
            slug: "environment-and-project",
            title: "环境、项目与开发工作流",
            description: "Expo、React Native CLI、Android、iOS、模拟器、真机、Metro 和日常开发命令。",
          },
          {
            slug: "core-components",
            title: "核心组件与原生视图",
            description: "View、Text、Image、Pressable、TextInput、Modal、SafeAreaView 和平台组件的职责。",
          },
          {
            slug: "styling-and-layout",
            title: "样式、Flexbox 与布局",
            description: "StyleSheet、Flexbox、尺寸、间距、绝对定位、Safe Area 和移动端布局边界。",
          },
          {
            slug: "platform-and-responsive",
            title: "平台差异与响应式设计",
            description: "Platform、平台文件、屏幕尺寸、方向、系统栏和 iOS/Android 差异的组织方法。",
          },
          {
            slug: "touch-and-gestures",
            title: "触摸、手势与交互反馈",
            description: "Pressable、触摸事件、手势状态、键盘焦点、长按、滑动和可访问反馈。",
          },
          {
            slug: "lists-and-scroll",
            title: "列表、滚动与虚拟化",
            description: "ScrollView、FlatList、SectionList、窗口化、分页、刷新、键和列表性能。",
          },
          {
            slug: "forms-and-keyboard",
            title: "表单、输入与键盘",
            description: "TextInput、受控输入、校验、键盘避让、焦点管理、提交和输入法差异。",
          },
          {
            slug: "images-assets",
            title: "图片、字体与静态资源",
            description: "本地和远程图片、尺寸、缓存、字体、图标、密度资源和加载失败处理。",
          },
          {
            slug: "navigation-and-routing",
            title: "导航与路由",
            description: "Stack、Tab、Drawer、参数、返回栈、深链、认证流程和导航状态建模。",
          },
          {
            slug: "state-network-data",
            title: "状态、网络与数据请求",
            description: "局部状态、全局状态、请求缓存、错误重试、分页、取消和离线数据边界。",
          },
          {
            slug: "permissions-and-device-apis",
            title: "权限、传感器与设备 API",
            description: "权限状态、定位、相机、通知、存储、设备信息和平台能力的统一封装。",
          },
          {
            slug: "accessibility",
            title: "可访问性",
            description: "accessibilityLabel、Role、State、焦点、动态公告、字体缩放和屏幕阅读器测试。",
          },
        ],
      },
      {
        title: "工程与性能",
        level: "advanced",
        items: [
          {
            slug: "rendering-and-threading",
            title: "渲染模型与线程",
            description: "React render、commit、Yoga、UI 线程、JavaScript 线程、原生事件和帧预算。",
          },
          {
            slug: "new-architecture",
            title: "New Architecture 总览",
            description: "Fabric、TurboModules、JSI、Codegen、Concurrent React 和迁移边界。",
          },
          {
            slug: "hermes-and-js-engine",
            title: "Hermes 与 JavaScript 引擎",
            description: "Hermes 字节码、启动、内存、调试、采样和 JavaScriptCore 的选择边界。",
          },
          {
            slug: "metro-and-bundling",
            title: "Metro、资源与构建产物",
            description: "Metro resolver、transformer、缓存、平台扩展名、bundle、Hermes 编译和构建排查。",
          },
          {
            slug: "native-modules",
            title: "Native Modules 与平台扩展",
            description: "原生模块的接口设计、Android/iOS 实现、异步调用、事件、线程和错误边界。",
          },
          {
            slug: "fabric-components",
            title: "Fabric Native Components",
            description: "原生视图组件、Props、Events、Codegen、布局测量和新架构组件封装。",
          },
          {
            slug: "animations",
            title: "动画与 Reanimated",
            description: "Animated、LayoutAnimation、手势动画、UI 线程、共享值和动画性能边界。",
          },
          {
            slug: "performance",
            title: "性能优化与性能分析",
            description: "首屏、帧率、JS 卡顿、列表、内存、包体积、profiling 和性能预算。",
          },
          {
            slug: "offline-and-sync",
            title: "离线、缓存与数据同步",
            description: "离线优先、持久化、队列、冲突、重试、网络状态和数据一致性。",
          },
          {
            slug: "storage-and-security",
            title: "存储、安全与隐私",
            description: "AsyncStorage、SQLite、Secure Storage、令牌、证书、日志、权限和敏感数据保护。",
          },
          {
            slug: "push-background-lifecycle",
            title: "推送、后台任务与应用生命周期",
            description: "前后台、冷启动、推送通知、后台刷新、任务幂等和系统限制。",
          },
          {
            slug: "deep-links-and-system",
            title: "深链、分享与系统集成",
            description: "URL、Universal Links、App Links、分享、文件、相机、系统设置和回调恢复。",
          },
          {
            slug: "testing",
            title: "测试：组件、原生与 E2E",
            description: "Jest、React Native Testing Library、Mock、原生集成测试、Detox 和测试隔离。",
          },
          {
            slug: "debugging-and-devtools",
            title: "调试、日志与开发工具",
            description: "Metro 日志、Dev Menu、Flipper、Hermes Inspector、原生日志和线上诊断。",
          },
          {
            slug: "internationalization",
            title: "国际化、字体与多窗口",
            description: "语言切换、RTL、日期数字格式、字体缩放、屏幕方向、平板和多窗口布局。",
          },
          {
            slug: "release-and-signing",
            title: "发布、签名与商店",
            description: "Android/iOS 构建、签名、环境配置、版本号、崩溃、OTA 边界和商店发布。",
          },
          {
            slug: "monorepo-and-ci",
            title: "Monorepo、依赖与 CI",
            description: "工作区、原生依赖、缓存、构建矩阵、供应链和可重复发布。",
          },
        ],
      },
      {
        title: "源码解析",
        kind: "source",
        level: "advanced",
        items: [
          {
            slug: "source-startup",
            title: "React Native 启动流程",
            description: "从原生入口、Bundle 加载、ReactInstance 到 RootView 挂载，串起应用启动的关键边界。",
          },
          {
            slug: "source-renderer",
            title: "渲染器源码：Fiber 到原生视图",
            description: "React 更新如何经过 Fabric、Shadow Tree、布局计算和 Mount 变成 Android/iOS 视图。",
          },
          {
            slug: "source-fabric",
            title: "Fabric 源码：Commit、Mount 与事件",
            description: "Surface、ShadowNode、Mutation、MountingCoordinator 和原生事件的执行路径。",
          },
          {
            slug: "source-jsi-turbomodules",
            title: "JSI、TurboModules 与 Codegen",
            description: "JavaScript 与 C++/Java/Kotlin/ObjC/Swift 之间的类型接口、同步调用和模块注册。",
          },
          {
            slug: "source-metro",
            title: "Metro 源码：解析、转换与依赖图",
            description: "Resolver、Transformer、Haste、缓存、bundle 图和平台扩展名如何协同。",
          },
          {
            slug: "source-hermes",
            title: "Hermes 源码：字节码与运行时",
            description: "Hermes 编译器、字节码、垃圾回收、调试协议和 React Native 启动优化。",
          },
        ],
      },
      {
        title: "面试速查",
        kind: "interview",
        level: "advanced",
        items: [
          {
            slug: "interview-foundation",
            title: "基础组件、布局与平台",
            description: "核心组件、Flexbox、Platform、导航、输入和 iOS/Android 差异的高频问题。",
          },
          {
            slug: "interview-layout-performance",
            title: "列表、动画与性能",
            description: "FlatList、帧率、JS/UI 线程、动画、内存和性能定位的高频问题。",
          },
          {
            slug: "interview-architecture",
            title: "新架构、Fabric 与 Hermes",
            description: "Bridge、JSI、TurboModules、Fabric、Codegen、Hermes 和渲染流水线的高频问题。",
          },
          {
            slug: "interview-native",
            title: "原生模块、权限与系统能力",
            description: "Native Module、原生事件、权限、推送、深链和平台集成的高频问题。",
          },
          {
            slug: "interview-testing-release",
            title: "测试、调试与发布",
            description: "Jest、E2E、崩溃、签名、构建、OTA、CI 和线上排查的高频问题。",
          },
          {
            slug: "interview-coding-design",
            title: "手写与移动端系统设计",
            description: "虚拟列表、缓存、离线同步、导航、任务队列和跨平台组件设计题。",
          },
        ],
      },
    ],
  },
  {
    slug: "vue",
    title: "Vue",
    description: "从 Vue 3 组件与响应式入门，继续学习 Composition API、Router、Pinia、编译器、渲染器源码和完整面试题。",
    category: "frontend",
    badge: "Vue",
    color: "bg-emerald-500 text-white",
    sections: [
      {
        title: "学习路线",
        level: "basic",
        items: [
          {
            slug: "learning-path",
            title: "Vue 学习路线",
            description: "按组件、响应式、路由状态和源码四阶段学习，用一次数据更新串起模板编译、依赖追踪和 DOM patch。",
          },
          {
            slug: "vue-map",
            title: "Vue 知识地图与速查表",
            description: "Vue 3 核心 API、组件通信、Router、Pinia、构建测试和源码目录总览。",
          },
        ],
      },
      {
        title: "组件与模板基础",
        level: "basic",
        items: [
          {
            slug: "sfc-and-script-setup",
            title: "单文件组件与 script setup",
            description: ".vue 文件结构、编译边界、script setup 宏、顶层绑定暴露和组件组织。",
          },
          {
            slug: "template-syntax",
            title: "模板语法与指令",
            description: "插值、属性绑定、条件和列表、事件修饰符、动态参数、模板引用与安全边界。",
          },
          {
            slug: "components-props-emits",
            title: "组件、Props 与事件",
            description: "组件注册、Props 校验与单向流、emits 声明、v-model 契约和属性透传。",
          },
          {
            slug: "slots-and-dynamic-components",
            title: "插槽、动态组件与复合组件",
            description: "默认、具名和作用域插槽，slot props，动态组件、组件身份与可复用 UI 组合。",
          },
          {
            slug: "lists-and-forms",
            title: "列表、Key 与表单",
            description: "v-for 的 key、数组更新、输入绑定、表单修饰符、动态字段和校验边界。",
          },
          {
            slug: "directives-and-events",
            title: "事件处理与自定义指令",
            description: "事件监听、修饰符、组件事件和原生事件边界，自定义指令生命周期与适用场景。",
          },
        ],
      },
      {
        title: "响应式与 Composition API",
        level: "basic",
        items: [
          {
            slug: "reactivity-ref-reactive",
            title: "ref、reactive 与响应式状态",
            description: "Proxy 与 getter/setter 的观察差异，深浅响应式、解包、解构丢失和状态更新规则。",
          },
          {
            slug: "computed-watch",
            title: "computed、watch 与 watchEffect",
            description: "派生状态、惰性缓存、显式和自动依赖、flush 时机、清理副作用和异步竞态。",
          },
          {
            slug: "lifecycle-and-template-refs",
            title: "生命周期与模板引用",
            description: "组件创建挂载更新卸载阶段、DOM 可用时机、模板 ref、nextTick 和副作用清理。",
          },
          {
            slug: "composables",
            title: "Composables 与逻辑复用",
            description: "把状态和副作用封装成组合式函数，约定命名、输入、返回值、生命周期和 SSR 安全。",
          },
        ],
      },
      {
        title: "进阶与工程实践",
        level: "advanced",
        items: [
          {
            slug: "provide-inject",
            title: "Provide / Inject 与依赖注入",
            description: "跨层级依赖、Symbol key、readonly 状态、默认值、响应式传播和组件边界。",
          },
          {
            slug: "vue-router",
            title: "Vue Router：路由、导航和守卫",
            description: "路由记录、动态参数、嵌套路由、导航守卫、懒加载、滚动行为和路由级数据竞态。",
          },
          {
            slug: "pinia-state",
            title: "Pinia 状态管理",
            description: "Setup/Options Store、state/getters/actions、组合 Store、插件、持久化和 SSR 隔离。",
          },
          {
            slug: "async-components-suspense",
            title: "异步组件与 Suspense",
            description: "defineAsyncComponent、加载错误状态、代码分割、Suspense 边界和异步依赖协调。",
          },
          {
            slug: "transitions-teleport-keepalive",
            title: "Transition、Teleport 与 KeepAlive",
            description: "进入离开过渡、DOM 目标迁移、组件缓存、激活停用钩子和缓存淘汰。",
          },
          {
            slug: "typescript",
            title: "Vue 与 TypeScript",
            description: "defineProps、defineEmits、泛型组件、模板 ref、组件实例类型和 vue-tsc 检查。",
          },
          {
            slug: "performance-rendering",
            title: "性能优化与调试",
            description: "依赖粒度、稳定 Props、计算缓存、列表虚拟化、异步拆分和 Vue Devtools 性能分析。",
          },
          {
            slug: "testing",
            title: "Vue 组件测试",
            description: "Vitest、Vue Test Utils、用户行为、异步更新、Router/Pinia mock 和组件测试层级。",
          },
          {
            slug: "ssr-hydration",
            title: "SSR 与 Hydration",
            description: "服务端渲染、客户端接管、状态序列化、跨请求隔离、随机数据和 hydration 不一致排查。",
          },
          {
            slug: "vue-ecosystem-map",
            title: "Vue 生态与状态管理地图",
            description: "梳理 Pinia、Vue Router、VueUse、Vue Query、组件测试和 SSR 工具的职责边界。",
          },
          {
            slug: "vue-query-state",
            title: "Vue Query 服务端状态",
            description: "查询缓存、queryKey、observer、失效、预取、乐观更新和 Vue 响应式适配。",
          },
          {
            slug: "vueuse-composables",
            title: "VueUse Composables 工具体系",
            description: "从 useEventListener、useStorage、useFetch 到生命周期清理和 SSR 安全。",
          },
        ],
      },
      {
        title: "源码解析",
        kind: "source",
        level: "advanced",
        items: [
          {
            slug: "source-architecture",
            title: "Vue 3 源码架构：从入口到 DOM",
            description: "packages monorepo、compiler、reactivity、runtime-core、runtime-dom 和一次更新的总调用链。",
          },
          {
            slug: "source-reactivity",
            title: "响应式核心：依赖收集与触发",
            description: "ReactiveEffect、activeEffect、targetMap、track/trigger、依赖清理和嵌套 effect 栈。",
          },
          {
            slug: "source-proxy-ref",
            title: "Proxy、Ref 与响应式代理缓存",
            description: "对象代理陷阱、属性标记、ref 解包、数组和集合处理、readonly 与代理身份缓存。",
          },
          {
            slug: "source-computed-watch",
            title: "Computed 与 Watch 源码",
            description: "脏标记、惰性求值、依赖转发、watch source 标准化、清理回调和调度选项。",
          },
          {
            slug: "source-scheduler",
            title: "Scheduler：更新队列与 nextTick",
            description: "任务去重、按组件 ID 排序、前置与后置回调、递归更新保护和 Promise flush。",
          },
          {
            slug: "source-compiler-sfc",
            title: "SFC 编译：script setup 与宏转换",
            description: "parse、compileScript、宏静态分析、模板绑定元数据和 Vite 插件如何拼装模块。",
          },
          {
            slug: "source-template-compiler",
            title: "模板编译：解析、转换与代码生成",
            description: "模板 AST、transform 插件、hoist/static cache、patch flags 和 render 函数生成。",
          },
          {
            slug: "source-renderer-patch",
            title: "Renderer 与 Patch：VNode 如何变成 DOM",
            description: "createVNode、mount/patch、keyed diff、最长递增子序列和 Host 操作抽象。",
          },
          {
            slug: "source-component-lifecycle",
            title: "组件实例、Setup 与生命周期",
            description: "组件实例创建、setup 上下文、渲染 effect、更新调度和生命周期回调注册。",
          },
          {
            slug: "source-ssr-hydration",
            title: "SSR Renderer 与 Hydration 源码",
            description: "服务端 VNode 序列化、流式输出、客户端节点匹配、事件绑定和不一致恢复。",
          },
          {
            slug: "source-pinia",
            title: "Pinia 源码：Store、EffectScope 与插件",
            description: "defineStore、state、getters、actions、$patch、订阅、插件和 SSR 隔离的实现链路。",
          },
          {
            slug: "source-vue-router",
            title: "Vue Router 源码：Matcher、History 与导航",
            description: "路由记录树、路径排名、history 抽象、导航队列、守卫执行和异步组件解析。",
          },
          {
            slug: "source-vueuse",
            title: "VueUse 源码：Composable 设计与清理",
            description: "组合式函数的输入规范、事件监听、可暂停控制、作用域清理和 SSR 分支。",
          },
          {
            slug: "source-vue-query",
            title: "Vue Query 源码：QueryObserver 与响应式绑定",
            description: "查询缓存、observer 通知、ref 参数适配、失效和组件卸载清理。",
          },
          {
            slug: "source-vue-test-utils",
            title: "Vue Test Utils 源码：挂载器与 Wrapper",
            description: "mount、虚拟 DOM 容器、组件 wrapper、事件触发和异步更新的测试适配层。",
          },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          {
            slug: "interview-vue-core",
            title: "Vue 核心与组件面试题",
            description: "Vue 3 基础、SFC、组件通信、模板指令、生命周期、Router 和 Pinia 高频问法。",
          },
          {
            slug: "interview-vue-reactivity",
            title: "响应式与 Watch 面试题",
            description: "ref/reactive、Proxy、依赖收集、computed、watch、nextTick 和更新时序。",
          },
          {
            slug: "interview-vue-source",
            title: "Vue 编译器与运行时源码题",
            description: "编译优化、VNode patch、Scheduler、组件实例、Hydration 和依赖追踪源码题。",
          },
          {
            slug: "interview-vue-output",
            title: "Vue 看代码说输出与更新时序",
            description: "解构响应性、批量更新、watch flush、组件事件、key 和异步竞态的代码题。",
          },
          {
            slug: "interview-vue-coding",
            title: "Vue 手写与实战场景题",
            description: "手写迷你响应式、useFetch、表格筛选、跨层状态和组件设计的实现题。",
          },
          {
            slug: "interview-vue-ecosystem",
            title: "Vue 生态与状态管理面试题",
            description: "Pinia、Vue Router、VueUse、Vue Query、组件测试和 SSR 状态隔离的高频题。",
          },
        ],
      },
    ],
  },
  {
    slug: "nextjs",
    title: "Next.js",
    description: "App Router、渲染方式、缓存和部署。",
    category: "frontend",
    badge: "N",
    color: "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900",
    sections: [
          {
                title: "学习路线与知识地图",
                level: "basic",
                items: [
                      {
                            slug: "learning-path",
                            title: "Next.js 学习路线",
                            description: "从第一个 App Router 页面走到服务端渲染、上线排障和源码调试，提供三种复习节奏和阶段验收。"
                      },
                      {
                            slug: "next-map",
                            title: "Next.js 知识地图",
                            description: "用路由、模块边界、渲染、缓存、传输和部署六个维度定位知识点和故障。"
                      },
                      {
                            slug: "installation-project-structure",
                            title: "安装、目录结构与开发命令",
                            description: "建立与课程版本一致的工程，识别构建产物、应用目录和框架约定。"
                      },
                      {
                            slug: "app-router-routes",
                            title: "App Router 文件约定与路径匹配",
                            description: "建立目录段和真实 URL 的映射，掌握路由组、私有目录、入口文件和冲突判断。"
                      },
                      {
                            slug: "layouts-pages",
                            title: "Page、Layout 与 Template",
                            description: "理解布局复用、动态参数范围、状态保留和错误边界层级。"
                      },
                      {
                            slug: "dynamic-routes-navigation",
                            title: "动态路由、查询参数与导航",
                            description: "掌握异步 params、generateStaticParams、Link 和 URL 状态。"
                      },
                      {
                            slug: "server-client-components",
                            title: "Server Components 与 Client Components",
                            description: "理解 RSC、SSR、客户端依赖图、序列化和嵌套组合。"
                      },
                      {
                            slug: "use-client-use-server",
                            title: "use client、use server 与模块边界",
                            description: "对照两种编译指令、文件和函数粒度、第三方库包装与服务端引用限制。"
                      },
                      {
                            slug: "data-fetching",
                            title: "数据获取、并行查询与请求去重",
                            description: "掌握服务端 fetch、数据库直读、React cache、客户端查询和数据瀑布诊断。"
                      },
                      {
                            slug: "loading-error-not-found",
                            title: "Loading、Error、Not Found 与恢复",
                            description: "用约定文件和 Suspense 为慢请求、业务失败、异常和不存在资源设计独立反馈。"
                      },
                      {
                            slug: "pages-router-migration",
                            title: "Pages Router 与 App Router 迁移",
                            description: "对照两套路由、数据获取、布局、API 和部署边界，制定可回滚的分阶段迁移方案。"
                      }
                ]
          },
          {
                title: "界面与资源",
                level: "basic",
                items: [
                      {
                            slug: "metadata",
                            title: "Metadata、SEO 与社交分享",
                            description: "实现静态与动态元数据、canonical、sitemap、robots 和分享图，并验证抓取效果。"
                      },
                      {
                            slug: "image-font-script",
                            title: "图片、字体、脚本与静态资源",
                            description: "合理使用 next/image、next/font、next/script 和 public，兼顾性能、可访问性和部署约束。"
                      },
                      {
                            slug: "css-styling",
                            title: "样式组织、CSS Modules 与 Tailwind",
                            description: "规划全局样式、组件作用域和生产 CSS，处理主题与样式顺序。"
                      }
                ]
          },
          {
                title: "路由进阶与服务端",
                level: "advanced",
                items: [
                      {
                            slug: "parallel-intercepting-routes",
                            title: "并行路由、拦截路由与可分享弹窗",
                            description: "理解 slot、相对段和硬刷新回退，用同一 URL 同时支持详情页与模态框。"
                      },
                      {
                            slug: "route-handlers",
                            title: "Route Handlers、BFF 与 Webhook",
                            description: "设计基于 Web Request 和 Response 的端点，覆盖参数校验、错误码、缓存和调用边界。"
                      },
                      {
                            slug: "proxy-middleware-boundary",
                            title: "Proxy、重写、重定向与请求边界",
                            description: "用 Proxy 完成轻量入口处理，掌握 matcher、执行顺序和鉴权职责。"
                      },
                      {
                            slug: "forms-server-actions",
                            title: "表单、Server Actions 与乐观更新",
                            description: "实现输入验证、待处理状态、写入后读到新数据以及重复提交控制。"
                      }
                ]
          },
          {
                title: "应用架构与类型",
                level: "advanced",
                items: [
                      {
                            slug: "authentication-security",
                            title: "认证、授权与数据访问层",
                            description: "把会话、资源权限、DTO、Cookie 和私有缓存约束落实到页面、Action 和 API。"
                      },
                      {
                            slug: "client-state-and-data",
                            title: "客户端状态、URL 与服务端数据",
                            description: "区分交互状态、可分享状态、持久业务数据和浏览器查询缓存，处理服务端注水与更新。"
                      },
                      {
                            slug: "typescript-next",
                            title: "Next.js TypeScript 与路由类型",
                            description: "运用 PageProps、LayoutProps、RouteContext、typedRoutes 和运行时校验。"
                      },
                      {
                            slug: "internationalization",
                            title: "国际化、语言路由与字典加载",
                            description: "构建语言前缀、服务端翻译、区域格式化及多语言 SEO。"
                      }
                ]
          },
          {
                title: "渲染、缓存与性能",
                level: "advanced",
                items: [
                      {
                            slug: "rendering-model",
                            title: "RSC、SSR、SSG、ISR 与 CSR",
                            description: "用执行位置、生成时机和发送产物区分容易混淆的渲染术语。"
                      },
                      {
                            slug: "static-dynamic-rendering",
                            title: "静态渲染、动态渲染与 ISR",
                            description: "分清构建期、按请求和重新生成的关系，处理未知参数、动态 API 与构建验证。"
                      },
                      {
                            slug: "cache-and-revalidation",
                            title: "缓存层级、失效与重新验证",
                            description: "逐层分析请求去重、Data Cache、路由输出、浏览器 Router 缓存与 CDN。"
                      },
                      {
                            slug: "cache-components",
                            title: "Cache Components、运行时数据与边界迁移",
                            description: "配置新缓存模型，识别构建可用数据、动态洞、边界诊断和旧配置迁移。"
                      },
                      {
                            slug: "use-cache",
                            title: "use cache、cacheLife、cacheTag 与缓存键",
                            description: "从缓存输入、生命周期和存储位置理解 use cache，并比较 remote 和 private。"
                      },
                      {
                            slug: "streaming-suspense",
                            title: "Streaming、Suspense 与流式错误处理",
                            description: "设计逐块交付的页面，区分网络首字节、完整可见和 hydrate。"
                      },
                      {
                            slug: "partial-prerendering",
                            title: "PPR、静态外壳与请求时填充",
                            description: "追踪同一路由中的 build-time shell、延后工作与服务端继续渲染。"
                      },
                      {
                            slug: "prefetch-navigation",
                            title: "Link 预取、Partial Prefetching 与导航缓存",
                            description: "理解可见链接、App Shell、完整预取、History 和浏览器段缓存。"
                      },
                      {
                            slug: "performance-optimization",
                            title: "Next.js 性能诊断与优化顺序",
                            description: "用指标定位慢首屏、资源过大、弱网导航和服务器负载，提供生产排查脚本。"
                      }
                ]
          },
          {
                title: "工程化与部署",
                level: "advanced",
                items: [
                      {
                            slug: "environment-config",
                            title: "环境变量、运行时和配置边界",
                            description: "设计开发、构建、部署三种环境的变量读法，避免把私密值送进浏览器或静态产物。"
                      },
                      {
                            slug: "testing",
                            title: "测试 Next.js 路由、组件与浏览器行为",
                            description: "建立单元、集成、端到端和构建回归的边界，避免只测实现细节。"
                      },
                      {
                            slug: "instrumentation-observability",
                            title: "instrumentation、日志、OpenTelemetry 与请求观测",
                            description: "为构建、请求、Server Action 和上游依赖建立可关联的诊断数据。"
                      },
                      {
                            slug: "assets-and-public",
                            title: "静态资源、basePath 与 CDN 地址",
                            description: "处理 public、静态导入、版本化和缓存响应。"
                      },
                      {
                            slug: "bundling-turbopack",
                            title: "Turbopack、模块图与构建诊断",
                            description: "理解 Next.js 16 默认 bundler 的任务图、增量计算、规则和产物检查。"
                      }
                ]
          },
          {
                title: "部署与综合实战",
                level: "advanced",
                items: [
                      {
                            slug: "self-hosting",
                            title: "Node.js 自托管、standalone 与启动边界",
                            description: "选择 Node、Docker 或适配器部署，检查文件追踪、缓存、图片和多进程一致性。"
                      },
                      {
                            slug: "static-export",
                            title: "静态导出、限制与替代设计",
                            description: "评估 output export 能否满足路由、数据、图片、Proxy 和重新验证需求。"
                      },
                      {
                            slug: "deployment-cdn",
                            title: "CDN、缓存头与平台适配",
                            description: "设计 HTML、Flight、静态资源和动态流量的缓存边界，避免版本和会话串线。"
                      },
                      {
                            slug: "project-lab",
                            title: "Next.js 综合项目实验",
                            description: "用一个可回归的图书商店串起路由、RSC、缓存、写入、观测和部署。"
                      }
                ]
          },
          {
                title: "源码解析",
                kind: "source",
                items: [
                      {
                            slug: "source-architecture",
                            title: "Next.js 源码总架构与阅读方法",
                            description: "以 CLI、构建器、服务器、客户端和 React 适配层为地图，建立能够逐层跟踪的源码入口。"
                      },
                      {
                            slug: "source-route-matching",
                            title: "路由扫描、正则和请求匹配源码",
                            description: "追踪 App Router 与 Pages Router 从文件路径到可执行匹配器的转换。"
                      },
                      {
                            slug: "source-app-router",
                            title: "App Router 客户端源码：树、reducer 与段缓存",
                            description: "解释客户端如何保存 router tree、发起导航、应用 Flight patch 和管理 prefetch。"
                      },
                      {
                            slug: "source-server-client-boundary",
                            title: "Server/Client 模块边界源码",
                            description: "解释 use client、use server 如何变成 client reference、server reference 和两套模块图。"
                      },
                      {
                            slug: "source-rsc-flight",
                            title: "React Flight 请求与响应源码",
                            description: "追踪 RSC payload 如何由服务端生成、编码、传输并在浏览器合并成 React 树。"
                      },
                      {
                            slug: "source-rendering-pipeline",
                            title: "Next.js 渲染流水线源码",
                            description: "从请求上下文、组件树创建到 HTML、Flight、流和缓存响应，解释首访与导航的差异。"
                      },
                      {
                            slug: "source-cache",
                            title: "Next.js 缓存源码：fetch、use cache 与 Incremental Cache",
                            description: "追踪缓存键、条目、读取、填充、过期和持久化适配器。"
                      },
                      {
                            slug: "source-revalidation",
                            title: "revalidateTag、updateTag 与 revalidatePath 源码",
                            description: "对照标签索引、路径失效和客户端刷新，解释三种 API 的边界。"
                      },
                      {
                            slug: "source-server-actions",
                            title: "Server Actions 源码：引用、POST、参数和失效",
                            description: "从编译生成的 server reference 追到 action-handler 执行、结果返回和页面更新。"
                      },
                      {
                            slug: "source-streaming",
                            title: "HTML、Flight 与 Suspense 流源码",
                            description: "解释 Web Stream、React render stream、head 插入和代理缓冲对体验的影响。"
                      },
                      {
                            slug: "source-turbopack",
                            title: "Turbopack 与 Next.js 编译图源码",
                            description: "从入口任务、模块转换、client reference 到 chunk 生成解释增量构建。"
                      },
                      {
                            slug: "source-build-manifest",
                            title: "构建清单与运行时连接",
                            description: "解析 routes manifest、build manifest、app paths、client references 和 server references 的职责。"
                      },
                      {
                            slug: "source-mini-next",
                            title: "手写一个最小 Next.js：文件路由、RSC 和缓存骨架",
                            description: "用可运行的伪实现复盘框架的最小职责边界，帮助面试时从原理落到代码。"
                      }
                ]
          },
          {
                title: "面试题",
                kind: "interview",
                items: [
                      {
                            slug: "interview-next-core",
                            title: "Next.js 核心架构面试题",
                            description: "覆盖 App Router、RSC、生命周期、版本差异和工程选择，训练先讲执行时机再讲 API。"
                      },
                      {
                            slug: "interview-next-routing",
                            title: "Next.js 路由与导航面试题",
                            description: "覆盖动态段、重写、并行拦截、Link 预取、History 和 Route Handler 冲突。"
                      },
                      {
                            slug: "interview-next-rendering",
                            title: "Next.js 渲染与边界面试题",
                            description: "覆盖静态/动态判定、Suspense、PPR、错误处理和 metadata 流式生成。"
                      },
                      {
                            slug: "interview-next-cache",
                            title: "Next.js 缓存与重新验证面试题",
                            description: "覆盖旧缓存模型、Cache Components、use cache、标签、路径、Router Cache 和一致性。"
                      },
                      {
                            slug: "interview-next-rsc",
                            title: "RSC、Flight 与 Server/Client 边界面试题",
                            description: "覆盖协议、序列化、hydrate、客户端引用和服务端安全。"
                      },
                      {
                            slug: "interview-next-server-actions",
                            title: "Server Actions 与表单面试题",
                            description: "覆盖编译引用、POST 执行、验证、并发、失效和渐进增强。"
                      },
                      {
                            slug: "interview-next-performance",
                            title: "Next.js 性能面试题",
                            description: "覆盖 LCP、INP、CLS、bundle、预取、缓存、流式和可观测性优化。"
                      },
                      {
                            slug: "interview-next-deployment",
                            title: "Next.js 部署、CDN 与故障排查面试题",
                            description: "覆盖 Node、standalone、静态导出、版本一致性、流式代理和环境变量。"
                      },
                      {
                            slug: "interview-next-coding",
                            title: "Next.js 手写与场景题",
                            description: "用代码实现路由匹配、缓存、Action 校验、Suspense 分块、预取调度和可测试数据层。"
                      }
                ]
          }
    ],
  },
  {
    slug: "css",
    title: "CSS",
    description: "从层叠、盒模型、Flex、Grid 到响应式、动画、工程化、浏览器样式计算和 CSS 性能。",
    category: "frontend",
    badge: "CSS",
    color: "bg-indigo-500 text-white",
    sections: [
      {
        title: "核心基础",
        level: "basic",
        items: [
          {
            slug: "fundamentals",
            title: "CSS 核心基础与布局",
            description: "选择器、层叠、盒模型、格式化上下文、Flex、Grid、定位、响应式和可访问性。",
          },
          {
            slug: "cascade-and-inheritance",
            title: "层叠、特异性与继承",
            description: "层叠顺序、层叠层、特异性、继承关键字和覆盖问题排查。",
          },
          {
            slug: "box-and-formatting-contexts",
            title: "盒模型与格式化上下文",
            description: "尺寸计算、display、BFC、margin 折叠、正常流与溢出边界。",
          },
          {
            slug: "flexbox-layout",
            title: "Flexbox 一维布局",
            description: "主轴与交叉轴、flex basis、增长收缩、换行和溢出排查。",
          },
          {
            slug: "grid-layout",
            title: "Grid 二维布局",
            description: "轨道尺寸、自动放置、命名区域、对齐和 Grid/Flex 配合。",
          },
          {
            slug: "responsive-css",
            title: "响应式布局与容器查询",
            description: "流式尺寸、媒体查询、容器查询、图片适配和用户偏好。",
          },
          {
            slug: "positioning-and-stacking",
            title: "定位、滚动与层叠上下文",
            description: "包含块、sticky、z-index、浮层裁剪和浏览器 top layer。",
          },
        ],
      },
      {
        title: "架构与性能",
        level: "advanced",
        items: [
          {
            slug: "architecture-and-performance",
            title: "CSS 工程化、主题与性能",
            description: "层叠层、设计 Token、组件样式、构建流水线、动画性能和大型项目架构。",
          },
          {
            slug: "motion-and-performance",
            title: "CSS 动画与渲染性能",
            description: "transition、动画偏好、布局绘制合成、布局抖动和性能验证。",
          },
        ],
      },
      {
        title: "源码解析",
        kind: "source",
        items: [
          {
            slug: "source-engine",
            title: "浏览器 CSS 引擎源码解析",
            description: "从 tokenizer、CSSOM、样式匹配、ComputedStyle 到 LayoutNG、绘制和合成。",
          },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          {
            slug: "interview-css",
            title: "CSS 核心、布局与性能面试题",
            description: "特异性、BFC、Flex、Grid、层叠上下文、布局抖动、动画和 CSS 源码题。",
          },
        ],
      },
    ],
  },
  {
    slug: "frontend-testing",
    title: "前端测试",
    description: "单元测试、组件测试、E2E、Mock、覆盖率、浏览器自动化和测试工程源码。",
    category: "frontend",
    badge: "Test",
    color: "bg-violet-600 text-white",
    sections: [
      {
        title: "核心基础",
        level: "basic",
        items: [
          {
            slug: "core",
            title: "前端测试体系基础",
            description: "测试分层、Vitest、Jest、Testing Library、MSW、异步测试、覆盖率和质量门禁。",
          },
          {
            slug: "unit-test-runner",
            title: "单元测试与测试运行器",
            description: "测试边界、Vitest/Jest、断言、Mock、定时器和覆盖率。",
          },
          {
            slug: "component-testing",
            title: "组件测试与可访问查询",
            description: "Testing Library 查询、用户操作、界面状态、表单和焦点验证。",
          },
          {
            slug: "async-network-mocking",
            title: "异步测试与网络 Mock",
            description: "MSW、等待策略、请求竞态、重试、定时器和请求清理。",
          },
        ],
      },
      {
        title: "E2E 与质量",
        level: "advanced",
        items: [
          {
            slug: "e2e-and-quality",
            title: "E2E 测试、视觉回归与 CI",
            description: "Playwright、Cypress、页面对象、fixture、认证、视觉测试、可访问性和稳定性治理。",
          },
          {
            slug: "browser-e2e",
            title: "浏览器端到端测试",
            description: "Playwright 定位器、浏览器状态、fixture、等待、网络与失败产物。",
          },
          {
            slug: "visual-accessibility-ci",
            title: "视觉回归、可访问性与 CI",
            description: "截图差异、自动检查边界、质量门禁、并行任务和稳定性治理。",
          },
        ],
      },
      {
        title: "源码解析",
        kind: "source",
        items: [
          {
            slug: "source-testing-runtime",
            title: "测试运行器与浏览器自动化源码",
            description: "测试发现、worker 调度、模块转换、Mock、Testing Library 和浏览器协议执行链路。",
          },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          {
            slug: "interview-frontend-testing",
            title: "前端测试体系面试题",
            description: "测试分层、Mock、异步等待、E2E 稳定性、fixture、覆盖率和测试运行器。",
          },
        ],
      },
    ],
  },
  {
    slug: "web-security",
    title: "Web 安全",
    description: "同源策略、CORS、XSS、CSRF、Cookie、CSP、OAuth、Trusted Types 和供应链安全。",
    category: "frontend",
    badge: "Sec",
    color: "bg-red-600 text-white",
    sections: [
      {
        title: "核心基础",
        level: "basic",
        items: [
          {
            slug: "core",
            title: "Web 安全核心知识",
            description: "威胁模型、同源策略、CORS、XSS、CSRF、Cookie、CSP 和安全编码。",
          },
          {
            slug: "origin-and-cors",
            title: "Origin、同源策略与 CORS",
            description: "源的定义、预检、凭证请求、缓存头和跨域排障。",
          },
          {
            slug: "xss-and-output-safety",
            title: "XSS 与安全输出",
            description: "输出上下文、DOM sink、富文本净化、URL 校验和注入防护。",
          },
          {
            slug: "cookies-sessions-csrf",
            title: "Cookie、Session 与 CSRF",
            description: "Cookie 属性、SameSite、会话轮换、CSRF token 和凭证边界。",
          },
          {
            slug: "csp-and-security-headers",
            title: "CSP 与安全响应头",
            description: "nonce/hash 策略、报告模式、HSTS、SRI 和部署验证。",
          },
        ],
      },
      {
        title: "纵深防御",
        level: "advanced",
        items: [
          {
            slug: "advanced-defense",
            title: "Web 安全进阶与纵深防御",
            description: "OAuth 2.0、OIDC、PKCE、Trusted Types、跨源隔离、文件安全和供应链治理。",
          },
          {
            slug: "oauth-oidc-pkce",
            title: "OAuth、OIDC 与 PKCE",
            description: "授权码流程、公开客户端、state/nonce、令牌和 BFF 架构。",
          },
          {
            slug: "trusted-types-and-supply-chain",
            title: "Trusted Types 与供应链安全",
            description: "DOM sink 保护、跨源隔离、依赖审计和第三方脚本边界。",
          },
        ],
      },
      {
        title: "源码解析",
        kind: "source",
        items: [
          {
            slug: "source-browser-security",
            title: "浏览器安全策略源码解析",
            description: "从 Origin、Fetch、Cookie、CORS、CSP 到站点隔离和进程通信的安全边界。",
          },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          {
            slug: "interview-web-security",
            title: "Web 安全面试题",
            description: "XSS、CSRF、CORS、Cookie、CSP、OAuth、Trusted Types、同源策略和供应链安全。",
          },
        ],
      },
    ],
  },
  {
    slug: "pwa",
    title: "PWA 与离线应用",
    description: "Manifest、Service Worker、Cache Storage、IndexedDB、离线同步、推送和安装更新。",
    category: "frontend",
    badge: "PWA",
    color: "bg-amber-600 text-white",
    sections: [
      {
        title: "核心基础",
        level: "basic",
        items: [
          {
            slug: "core",
            title: "PWA 与 Service Worker 基础",
            description: "Manifest、Service Worker 生命周期、缓存策略、离线回退、安装和 DevTools 调试。",
          },
          {
            slug: "manifest-and-installation",
            title: "Web App Manifest 与安装",
            description: "应用身份、启动路径、scope、图标和安装行为验证。",
          },
          {
            slug: "service-worker-lifecycle-updates",
            title: "Service Worker 生命周期与更新",
            description: "安装、waiting、activate、页面控制和新旧版本兼容。",
          },
          {
            slug: "cache-strategies",
            title: "Cache Storage 与缓存策略",
            description: "资源分类、缓存策略、过期清理、离线回退和测试矩阵。",
          },
        ],
      },
      {
        title: "离线数据与同步",
        level: "advanced",
        items: [
          {
            slug: "offline-sync",
            title: "离线优先、数据同步与冲突解决",
            description: "IndexedDB、Outbox、幂等、Background Sync、Push、版本迁移和离线安全。",
          },
          {
            slug: "offline-data-model",
            title: "IndexedDB 与离线数据模型",
            description: "本地数据分层、事务、schema 迁移、存储配额和账号隔离。",
          },
          {
            slug: "sync-conflicts-and-outbox",
            title: "Outbox、重试与冲突解决",
            description: "幂等请求、同步队列、版本冲突、恢复和后台同步边界。",
          },
          {
            slug: "push-and-background-work",
            title: "Push、通知与后台任务",
            description: "推送订阅、通知点击、后台触发、用户授权和隐私。",
          },
        ],
      },
      {
        title: "源码解析",
        kind: "source",
        items: [
          {
            slug: "source-service-worker",
            title: "Service Worker 生命周期与请求拦截源码",
            description: "注册、安装、等待、激活、fetch 事件、Cache Storage 和页面控制关系。",
          },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          {
            slug: "interview-pwa",
            title: "PWA 与离线应用面试题",
            description: "Service Worker 生命周期、缓存策略、离线同步、幂等、更新和安全边界。",
          },
        ],
      },
    ],
  },
  {
    slug: "web-media",
    title: "Web 多媒体与实时通信",
    description: "媒体采集、播放、录制、Web Audio、WebRTC、WebTransport、编解码和实时通信架构。",
    category: "frontend",
    badge: "Media",
    color: "bg-cyan-600 text-white",
    sections: [
      {
        title: "核心基础",
        level: "basic",
        items: [
          {
            slug: "core",
            title: "Web 多媒体基础",
            description: "MediaStream、摄像头、麦克风、屏幕共享、MediaRecorder、Web Audio 和编码兼容性。",
          },
          {
            slug: "media-playback-and-streaming",
            title: "媒体播放与流媒体",
            description: "HTMLMediaElement、播放状态、字幕、MSE 和媒体资源释放。",
          },
          {
            slug: "capture-and-permissions",
            title: "媒体采集与设备权限",
            description: "摄像头、麦克风、屏幕共享、约束、设备切换和权限错误。",
          },
          {
            slug: "recording-and-web-audio",
            title: "媒体录制与 Web Audio",
            description: "MediaRecorder、音频节点图、实时分析、内存和资源清理。",
          },
          {
            slug: "codecs-and-webcodecs",
            title: "容器、编解码与 WebCodecs",
            description: "媒体管线、能力检测、队列背压、帧生命周期和兼容回退。",
          },
        ],
      },
      {
        title: "实时通信",
        level: "advanced",
        items: [
          {
            slug: "webrtc-webtransport",
            title: "WebRTC 与 WebTransport",
            description: "SDP、ICE、STUN、TURN、DataChannel、SFU、QUIC、可靠流和不可靠数据报。",
          },
          {
            slug: "webrtc-signaling-and-ice",
            title: "WebRTC 信令与 ICE",
            description: "Offer/Answer、SDP、候选交换、STUN/TURN 和连接质量排查。",
          },
          {
            slug: "datachannel-and-webtransport",
            title: "DataChannel 与 WebTransport",
            description: "可靠性语义、数据流、datagram、背压和传输选型。",
          },
        ],
      },
      {
        title: "源码解析",
        kind: "source",
        items: [
          {
            slug: "source-media-pipeline",
            title: "浏览器媒体与实时传输管线源码",
            description: "HTMLMediaElement、解复用、解码、WebRTC RTP 管线、WebTransport 和 QUIC。",
          },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          {
            slug: "interview-web-media",
            title: "Web 多媒体与实时通信面试题",
            description: "MediaStream、权限、WebRTC 连接、TURN、SFU、WebTransport、媒体管线和排障。",
          },
        ],
      },
    ],
  },
  {
    slug: "web-graphics",
    title: "Web 图形与可视化",
    description: "SVG、Canvas、D3、ECharts、WebGL、WebGPU、GPU 管线、交互和可访问性。",
    category: "frontend",
    badge: "GPU",
    color: "bg-fuchsia-600 text-white",
    sections: [
      {
        title: "核心基础",
        level: "basic",
        items: [
          {
            slug: "core",
            title: "Web 图形与可视化基础",
            description: "SVG、Canvas、D3、ECharts、坐标映射、命中检测、大数据量渲染和可访问性。",
          },
          {
            slug: "svg-and-charting",
            title: "SVG、D3 与图表基础",
            description: "SVG 坐标、比例尺、数据绑定、语义和图表交互。",
          },
          {
            slug: "canvas-2d-and-high-dpi",
            title: "Canvas 2D 与高 DPI",
            description: "backing store、DPR、绘图状态、尺寸变化、导出和替代内容。",
          },
          {
            slug: "coordinates-and-hit-testing",
            title: "坐标映射与命中检测",
            description: "坐标空间换算、几何命中、空间索引和 Tooltip 定位。",
          },
        ],
      },
      {
        title: "GPU 图形与计算",
        level: "advanced",
        items: [
          {
            slug: "webgl-webgpu",
            title: "WebGL、WebGPU 与 GPU 编程",
            description: "Shader、Buffer、Texture、Pipeline、Bind Group、Compute Shader、性能和降级。",
          },
          {
            slug: "webgl-rendering",
            title: "WebGL 渲染与资源管理",
            description: "Shader、Program、Buffer、Texture、Context 丢失和性能排查。",
          },
          {
            slug: "webgpu-rendering-and-compute",
            title: "WebGPU 渲染与计算",
            description: "Adapter、Device、Pipeline、Bind Group、WGSL 和 Compute Shader。",
          },
          {
            slug: "visualization-performance-accessibility",
            title: "可视化性能与无障碍",
            description: "渲染模型、大数据量优化、交互命中、辅助信息和性能测量。",
          },
        ],
      },
      {
        title: "源码解析",
        kind: "source",
        items: [
          {
            slug: "source-rendering-pipeline",
            title: "浏览器图形渲染管线源码",
            description: "Canvas、WebGL、WebGPU、命令缓冲、GPU 进程、合成和显示管线。",
          },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          {
            slug: "interview-web-graphics",
            title: "Web 图形与可视化面试题",
            description: "SVG、Canvas、WebGL、WebGPU、DPR、GPU 资源、渲染管线和可访问性。",
          },
        ],
      },
    ],
  },
  {
    slug: "observability",
    title: "前端可观测性与监控",
    description: "从监控原理、浏览器 RUM、分布式追踪到 Sentry 与 SkyWalking 源码，建立完整的线上诊断能力。",
    category: "frontend",
    badge: "APM",
    color: "bg-sky-700 text-white",
    sections: [
      {
        title: "监控基础与浏览器 RUM",
        level: "basic",
        items: [
          {
            slug: "monitoring-principles",
            title: "可观测性与监控原理",
            description: "指标、日志、链路、事件、SLI/SLO、采样、基数、告警和遥测数据管线。",
          },
          {
            slug: "frontend-rum",
            title: "浏览器 RUM 与前端性能监控",
            description: "Web Vitals、JavaScript 错误、资源失败、SPA 路由、用户会话和端到端关联。",
          },
        ],
      },
      {
        title: "生产实践",
        level: "advanced",
        items: [
          {
            slug: "production-monitoring",
            title: "生产监控、追踪采样与告警治理",
            description: "跨端 Trace Context、发布关联、动态采样、成本基数控制、隐私、告警和故障排查。",
          },
        ],
      },
      {
        title: "源码解析",
        kind: "source",
        items: [
          {
            slug: "source-sentry",
            title: "Sentry JavaScript SDK 与事件处理源码",
            description: "从 Integration、Scope、事件处理、Envelope、Transport 到 Relay 和 Source Map 关联。",
          },
          {
            slug: "source-skywalking",
            title: "SkyWalking Browser Agent 与 OAP 源码",
            description: "跟踪 Client JS、浏览器协议、sw8 传播、OAP Receiver、分析、存储和查询。",
          },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          {
            slug: "interview-monitoring",
            title: "前端监控与可观测性面试题",
            description: "覆盖 RUM、Web Vitals、错误采集、分布式追踪、Sentry、SkyWalking、采样和告警。",
          },
        ],
      },
    ],
  },
  {
    slug: "engineering",
    title: "前端工程化",
    description: "从模块解析、构建流水线到 Monorepo、源码和发布运维，完整理解现代前端项目如何开发、构建、测试和交付。",
    category: "frontend",
    badge: "FE",
    color: "bg-blue-600 text-white",
    sections: [
      {
        title: "学习路线与知识地图",
        level: "basic",
        items: [
          { slug: "learning-path", title: "前端工程化学习路线", description: "以一次应用发布为主线，串起模块图、chunk 图、任务图、工具选择和排障顺序。" },
          { slug: "engineering-map", title: "前端工程化知识地图", description: "按问题现象定位安装、解析、转换、打包、缓存、发布和源码入口。" },
        ],
      },
      {
        title: "基础工具与构建流程",
        level: "basic",
        items: [
          { slug: "build-pipeline", title: "前端构建流水线", description: "从入口文件开始，理解 resolve、load、transform、分析、分块和产物输出。" },
          { slug: "module-resolution", title: "模块解析与 package exports", description: "掌握相对路径、裸模块、条件导出、别名、工作区包和类型解析的边界。" },
          { slug: "package-management", title: "包管理、锁文件与依赖治理", description: "理解 dependencies、peerDependencies、锁文件、pnpm 链接和原生依赖排障。" },
          { slug: "typescript-build", title: "TypeScript 与构建工具协作", description: "区分类型检查、语法转换、声明输出、项目引用和 bundler 的职责。" },
          { slug: "vite", title: "Vite 完整指南", description: "开发服务器、生产构建、配置、插件、依赖优化、环境变量和常见排障。" },
          { slug: "webpack", title: "Webpack 完整指南", description: "入口、loader、plugin、模块图、chunk、runtime、缓存和迁移思路。" },
          { slug: "rollup", title: "Rollup 完整指南", description: "库构建、ESM、tree shaking、插件钩子、输出格式和多入口设计。" },
          { slug: "babel-swc-esbuild", title: "Babel、SWC 与 esbuild", description: "从 AST 转换到原生实现，比较语法覆盖、速度、插件生态和组合方式。" },
          { slug: "assets-css", title: "资源、CSS 与字体处理", description: "图片、字体、CSS、PostCSS、URL、hash、public 目录和资源缓存策略。" },
          { slug: "env-targets", title: "环境变量、浏览器目标与 Polyfill", description: "统一开发、测试、构建和部署环境，理解 target、browserslist 和运行时能力。" },
          { slug: "hmr", title: "HMR 热更新机制", description: "模块更新传播、状态保留边界、接受更新、全量刷新和框架插件协作。" },
          { slug: "code-splitting", title: "代码分割与动态加载", description: "入口、动态 import、共享 chunk、预加载、资源命名和拆包边界。" },
          { slug: "tree-shaking", title: "Tree Shaking 与副作用", description: "静态模块分析、sideEffects、纯调用标记、CommonJS 边界和误删排查。" },
          { slug: "source-maps", title: "Source Map 与线上调试", description: "VLQ 映射、链式 source map、发布版本对应、隐私和错误堆栈还原。" },
          { slug: "quality-gates", title: "类型、Lint、测试与质量门禁", description: "把格式化、类型检查、单元测试、构建和体积预算组合成可执行门禁。" },
          { slug: "library-publishing", title: "前端库构建与发布", description: "双模块输出、exports、类型声明、peer 依赖、CSS 入口和消费端验证。" },
        ],
      },
      {
        title: "工程实践与架构",
        level: "advanced",
        items: [
          { slug: "plugin-system", title: "构建工具插件系统", description: "解析、加载、转换、生成和构建钩子的职责，设计一个可测试插件。" },
          { slug: "dependency-prebundle", title: "依赖预构建与缓存", description: "为什么开发服务器要预构建依赖，缓存键如何计算，何时需要强制失效。" },
          { slug: "css-pipeline", title: "CSS 工程化流水线", description: "PostCSS、CSS Modules、原子化 CSS、层叠层、按需提取和生产压缩。" },
          { slug: "server-rendering-build", title: "SSR、SSG 与多运行时构建", description: "服务端 bundle、客户端 bundle、manifest、hydration 资源和边缘运行时差异。" },
          { slug: "module-federation", title: "微前端与 Module Federation", description: "远程模块、共享依赖、版本协商、运行时失败和独立部署边界。" },
          { slug: "monorepo", title: "Monorepo 与 pnpm workspace", description: "工作区边界、包依赖、任务顺序、公共配置和发布策略。" },
          { slug: "workspace-design", title: "大型前端仓库设计", description: "应用、库、工具包和配置包的分层，防止循环依赖与隐式耦合。" },
          { slug: "task-cache", title: "任务图与构建缓存", description: "任务依赖、输入指纹、输出恢复、远程缓存和错误命中排查。" },
          { slug: "build-performance", title: "构建性能与产物性能", description: "分别测安装、启动、转换、链接、压缩、传输、解析和执行成本。" },
          { slug: "bundle-analysis", title: "产物分析与体积预算", description: "从 stats、source map 和网络瀑布定位依赖膨胀，建立预算和回归检测。" },
          { slug: "security-supply-chain", title: "依赖安全与供应链治理", description: "锁文件、脚本权限、依赖审计、发布完整性、密钥和构建隔离。" },
          { slug: "ci-cd-engineering", title: "前端 CI/CD 工程", description: "安装、检查、构建、制品、部署、灰度、回滚和可观测日志的流水线设计。" },
          { slug: "release-deployment", title: "发布、缓存与回滚", description: "内容寻址资源、HTML 版本、CDN、缓存失效、异步 chunk 和安全回滚。" },
          { slug: "project-lab", title: "从空项目到可回滚发布", description: "用一个管理台项目实践分包、测试、Monorepo、缓存、部署和回滚。" },
        ],
      },
      {
        title: "工具源码解析",
        kind: "source",
        items: [
          { slug: "source-vite-serve", title: "Vite 开发服务器源码", description: "从 createServer 追到中间件、模块请求、transform pipeline 和缓存。" },
          { slug: "source-vite-hmr", title: "Vite HMR 源码与更新传播", description: "文件变化如何找到模块、计算边界、发送消息并在浏览器应用更新。" },
          { slug: "source-webpack-compiler", title: "Webpack Compiler 与 Compilation 源码", description: "Compiler、Compilation、Module、Chunk 和 runtime 之间的构建调用链。" },
          { slug: "source-rollup", title: "Rollup 模块图与 Tree Shaking 源码", description: "模块扫描、绑定、可达性分析、chunk 生成和输出阶段。" },
          { slug: "source-babel", title: "Babel AST 转换源码", description: "parse、traverse、visitor、transform、generator 和 source map 的实现边界。" },
          { slug: "source-swc", title: "SWC 原生编译器源码", description: "Rust AST、遍历器、转换 pass、并行执行和 JavaScript 绑定。" },
          { slug: "source-esbuild", title: "esbuild Parser 与 Linker 源码", description: "解析、符号表、扫描、链接、分块和并行编译的关键数据结构。" },
          { slug: "source-rolldown", title: "Rolldown 构建器源码", description: "理解 Rust 构建器如何组织扫描、模块图、链接、chunk 和插件兼容层。" },
          { slug: "source-pnpm", title: "pnpm 安装与链接源码", description: "依赖解析、内容寻址存储、虚拟 store、链接和锁文件状态。" },
          { slug: "source-turbo", title: "Turborepo 任务哈希源码", description: "任务图、环境变量、输入文件、输出文件和缓存键的形成过程。" },
          { slug: "source-module-graph", title: "手写模块图与依赖缓存", description: "用最小代码实现模块解析、递归扫描、循环依赖和缓存复用。" },
          { slug: "source-mini-bundler", title: "手写迷你打包器", description: "从多个 ES Module 生成可运行 bundle，逐步加入作用域、分包和 source map。" },
        ],
      },
      {
        title: "工程化面试与手写题",
        kind: "interview",
        items: [
          { slug: "interview-toolchain", title: "构建工具基础面试题", description: "模块解析、loader、plugin、Vite、Webpack、Rollup 和编译目标高频题。" },
          { slug: "interview-optimization", title: "构建与性能优化面试题", description: "首屏、分包、Tree Shaking、缓存、source map 和体积回归的追问。" },
          { slug: "interview-source", title: "工程化源码面试题", description: "围绕模块图、HMR、Compiler、AST、链接器和任务哈希追踪调用链。" },
          { slug: "interview-operations", title: "Monorepo、CI/CD 与发布面试题", description: "工作区依赖、缓存命中、灰度部署、异步 chunk 404 和回滚场景题。" },
          { slug: "interview-library", title: "前端库设计与发布面试题", description: "exports、双模块、类型声明、peer 依赖、CSS 和兼容性边界。" },
          { slug: "interview-coding", title: "工程化手写题", description: "手写依赖图、loader、插件容器、任务调度器、缓存和 bundle 分析器。" },
        ],
      },
    ],
  },
  // ---------- 语言基础 ----------
  {
    slug: "javascript",
    title: "JavaScript",
    description: "语法、原型、异步、引擎运行时、源码解析和面试题。",
    category: "language",
    badge: "JS",
    color: "bg-yellow-400 text-neutral-900",
    sections: [
      {
        title: "语法基础",
        level: "basic",
        items: [
          {
            slug: "variables-and-scope",
            title: "变量和作用域",
            description: "var、let、const 的区别，作用域和变量提升，全局作用域的两层和块级作用域的细节。",
          },
          {
            slug: "data-types",
            title: "数据类型",
            description: "原始类型、引用类型、类型判断和类型转换。",
          },
          {
            slug: "operators-and-control-flow",
            title: "运算符和流程控制",
            description: "算术、逻辑和其他运算符，优先级、自动分号插入，以及条件和循环语句。",
          },
          {
            slug: "error-handling",
            title: "错误处理",
            description: "错误类型、try/catch/finally、自定义错误，错误分类、断言、错误监控和 React 错误边界。",
          },
        ],
      },
      {
        title: "内置对象",
        level: "basic",
        items: [
          {
            slug: "strings",
            title: "字符串常用方法",
            description: "长度和 Unicode、查找、截取、替换、模板字符串和排序。",
          },
          {
            slug: "arrays",
            title: "数组常用方法",
            description: "遍历、查找、变换和排序数组的常用方法。",
          },
          {
            slug: "object-methods",
            title: "Object 的静态方法",
            description: "创建、遍历、复制合并、判断属性、分组，以及原型污染。",
          },
          {
            slug: "math",
            title: "数学运算和随机数",
            description: "取整、最大最小值、随机数和洗牌、角度换算，以及 Number 的判断和解析。",
          },
          {
            slug: "regex",
            title: "正则表达式",
            description: "语法、分组、断言、常用方法，以及 lastIndex 和回溯的坑。",
          },
          {
            slug: "date-and-intl",
            title: "日期和 Intl 格式化",
            description: "Date 的用法和坑，用 Intl 格式化日期、相对时间和金额。",
          },
          {
            slug: "json",
            title: "JSON",
            description: "stringify 和 parse 的规则、参数，以及大整数、循环引用的处理。",
          },
        ],
      },
      {
        title: "函数与对象",
        level: "basic",
        items: [
          {
            slug: "functions-and-closures",
            title: "函数和闭包",
            description: "函数的几种写法、arguments 和 IIFE，闭包的用法、完整的防抖节流、React 的闭包陷阱。",
          },
          {
            slug: "this",
            title: "this 指向",
            description: "不同调用方式下 this 指向谁，call、apply、bind，间接调用、class 和全局环境里的 this。",
          },
          {
            slug: "prototype-and-class",
            title: "原型和 class",
            description: "原型链的全貌、ES5 的几种继承、class 的写法、继承内置类和 Mixin。",
          },
        ],
      },
      {
        title: "ES6+ 新特性",
        level: "basic",
        items: [
          {
            slug: "es6-overview",
            title: "ES6+ 总览",
            description: "ES2015 到现在每年新增了哪些常用特性，当速查表用。",
          },
          {
            slug: "destructuring-and-spread",
            title: "解构、展开和剩余参数",
            description: "数组和对象的解构，以及 ... 的两种用法。",
          },
          {
            slug: "modules",
            title: "模块",
            description: "import 和 export 的写法，单例和实时绑定、导入 JSON、import.meta、动态导入和 CommonJS 互操作。",
          },
          {
            slug: "map-and-set",
            title: "Map 和 Set",
            description: "Map、Set 以及 WeakMap、WeakSet 的用法和区别。",
          },
          {
            slug: "optional-chaining",
            title: "可选链和空值合并",
            description: "?.、?? 和逻辑赋值运算符。",
          },
          {
            slug: "symbol",
            title: "Symbol",
            description: "唯一值、作为属性键、全局注册和内置 Symbol。",
          },
          {
            slug: "iterators-and-generators",
            title: "迭代器和生成器",
            description: "可迭代协议、生成器的 next 传值、return 和 throw、yield*，以及异步迭代。",
          },
        ],
      },
      {
        title: "异步",
        level: "basic",
        items: [
          {
            slug: "event-loop",
            title: "事件循环",
            description: "调用栈、宏任务、微任务和代码的执行顺序。",
          },
          {
            slug: "promise",
            title: "Promise",
            description: "Promise 的状态、链式调用和并发方法，thenable、promisify、串行执行、取消和常见反模式。",
          },
          {
            slug: "async-await",
            title: "async / await",
            description: "用同步的写法写异步代码，错误处理、return await、并行时的取消、竞态和异步初始化。",
          },
        ],
      },
      {
        title: "语言原理",
        level: "advanced",
        items: [
          {
            slug: "execution-context",
            title: "执行上下文和调用栈",
            description: "执行上下文的组成、环境记录的种类、this 绑定、块级作用域和闭包的底层。",
          },
          {
            slug: "type-conversion-internals",
            title: "类型转换的底层规则",
            description: "ToPrimitive、加号和 == 的判断步骤。",
          },
          {
            slug: "number-internals",
            title: "数字的底层表示",
            description: "IEEE 754、精度问题、安全整数、-0 和 NaN、舍入、位运算和 BigInt。",
          },
          {
            slug: "property-descriptors",
            title: "属性描述符和对象冻结",
            description: "writable、enumerable、configurable，以及 freeze 和 seal。",
          },
          {
            slug: "proxy-and-reflect",
            title: "Proxy 和 Reflect",
            description: "拦截对象操作，以及用它实现简易的响应式。",
          },
          {
            slug: "strict-mode-and-eval",
            title: "严格模式、eval 和 with",
            description: "严格模式的全部变化，以及 eval、new Function 和 with 为什么危险。",
          },
        ],
      },
      {
        title: "源码解析",
        kind: "source",
        level: "advanced",
        items: [
          {
            slug: "v8-engine",
            title: "V8 引擎是怎么执行 JS 的",
            description: "预解析、字节码和反馈向量、四层编译、隐藏类、元素种类和字符串表示。",
          },
          {
            slug: "memory-and-gc",
            title: "内存管理和垃圾回收",
            description: "可达性、三色标记、分代回收、写屏障、并发标记和堆快照分析。",
          },
          {
            slug: "module-loading",
            title: "ES Module 的加载过程",
            description: "构建、链接、执行三个阶段，实时绑定、循环依赖和顶层 await。",
          },
          {
            slug: "compilation",
            title: "代码是怎么被编译的",
            description: "词法分析、AST、Babel 插件、语法转换和 polyfill、source map 和压缩。",
          },
          {
            slug: "node-event-loop",
            title: "Node.js 的事件循环",
            description: "六个阶段、nextTick、setImmediate 和线程池。",
          },
        ],
      },
      {
        title: "二进制和文件",
        level: "advanced",
        items: [
          {
            slug: "binary-data",
            title: "二进制数据",
            description: "ArrayBuffer、TypedArray、DataView、字节序、文本编码和 Base64。",
          },
          {
            slug: "blob-and-file",
            title: "Blob、File 和文件处理",
            description: "选择文件、预览、读取、下载导出、上传进度和大文件分片上传。",
          },
        ],
      },
      {
        title: "编程思想",
        level: "advanced",
        items: [
          {
            slug: "functional-programming",
            title: "函数式编程",
            description: "纯函数、不可变数据、声明式和函数组合。",
          },
          {
            slug: "design-patterns",
            title: "常用设计模式",
            description: "单例、工厂、策略、观察者、代理、装饰器和适配器。",
          },
        ],
      },
      {
        title: "手写实现",
        level: "advanced",
        items: [
          {
            slug: "handwritten-basics",
            title: "手写 call、bind、new 和深拷贝",
            description: "通过手写理解 this、原型链和深拷贝。",
          },
          {
            slug: "handwritten-promise",
            title: "手写 Promise",
            description: "按 Promises/A+ 的核心规则实现一个 Promise。",
          },
          {
            slug: "handwritten-utils",
            title: "手写常用工具函数",
            description: "柯里化、发布订阅、并发控制、失败重试和 LRU 缓存。",
          },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          {
            slug: "interview-basics",
            title: "类型和基础",
            description: "数据类型、类型转换、变量声明、数组和对象。",
          },
          {
            slug: "interview-core",
            title: "作用域、闭包、this 和原型",
            description: "核心概念和看代码说输出题，以及模块和错误处理。",
          },
          {
            slug: "interview-source",
            title: "引擎、模块和运行时源码题",
            description: "V8 执行流水线、垃圾回收、Promise 解析、ES Module 链接和 Node.js 事件循环。",
          },
          {
            slug: "interview-async",
            title: "异步和事件循环",
            description: "输出顺序题、Promise 和 async/await。",
          },
          {
            slug: "interview-browser",
            title: "浏览器和性能",
            description: "渲染、缓存、事件、存储、内存、安全和跨域。",
          },
          {
            slug: "interview-handwritten",
            title: "手写代码",
            description: "手写题汇总，以及 allSettled、reduce、数组转树等。",
          },
        ],
      },
    ],
  },
  {
    slug: "typescript",
    title: "TypeScript",
    description: "基础类型、对象和函数、泛型、类型编程、型变、tsconfig、声明文件和编译器源码。",
    category: "language",
    badge: "TS",
    color: "bg-blue-600 text-white",
    sections: [
      {
        title: "入门",
        level: "basic",
        items: [
          {
            slug: "getting-started",
            title: "TypeScript 是什么",
            description: "解决什么问题、类型擦除、tsc 和只擦除类型的工具、strict 模式，以及在 JS 项目里逐步引入。",
          },
          {
            slug: "basic-types",
            title: "基础类型",
            description: "原始类型、数组和元组、字面量类型、null 和 undefined，以及 any、unknown、never、void。",
          },
          {
            slug: "type-inference",
            title: "类型推断和类型断言",
            description: "推断规则和拓宽、什么时候写类型、as const、as 和非空断言、satisfies。",
          },
        ],
      },
      {
        title: "对象和函数",
        level: "basic",
        items: [
          {
            slug: "object-types",
            title: "对象类型：interface 和 type",
            description: "可选和只读属性、Record、结构化类型、扩展和复用、interface 和 type 怎么选。",
          },
          {
            slug: "functions",
            title: "函数的类型",
            description: "参数和返回值、对象参数、函数类型、回调的兼容规则、函数重载和断言函数。",
          },
          {
            slug: "union-and-narrowing",
            title: "联合类型和类型收窄",
            description: "各种收窄方式、类型谓词、可辨识联合、穷尽检查、收窄的局限和交叉类型。",
          },
        ],
      },
      {
        title: "类和泛型",
        level: "basic",
        items: [
          {
            slug: "classes-and-enums",
            title: "类和枚举",
            description: "字段和访问修饰符、private 和 #、参数属性、implements、抽象类，以及枚举和它的替代写法。",
          },
          {
            slug: "generics",
            title: "泛型",
            description: "泛型函数和推断、extends 约束、泛型类型和类、const 类型参数、NoInfer 和常见的误用。",
          },
        ],
      },
      {
        title: "类型编程",
        level: "advanced",
        items: [
          {
            slug: "type-operators",
            title: "类型操作符",
            description: "keyof、typeof 和索引访问，从值得到类型，以及它们的组合用法。",
          },
          {
            slug: "mapped-types",
            title: "映射类型",
            description: "映射语法、修饰符的增减、用 as 重映射和过滤键，以及从配置生成类型。",
          },
          {
            slug: "conditional-types",
            title: "条件类型和 infer",
            description: "条件类型、分布式条件类型、infer 的模式匹配、递归，以及在函数里使用的限制。",
          },
          {
            slug: "template-literal-types",
            title: "模板字面量类型",
            description: "拼接和大小写工具、用 infer 拆字符串、路由参数和文案键路径。",
          },
          {
            slug: "utility-types",
            title: "内置工具类型",
            description: "常用工具类型的作用和实现、实际项目里的组合，以及 Omit 的两个坑。",
          },
        ],
      },
      {
        title: "类型系统",
        level: "advanced",
        items: [
          {
            slug: "variance",
            title: "类型兼容性和型变",
            description: "子类型、协变和逆变、方法参数的双变、数组协变的问题，以及 in 和 out 注解。",
          },
        ],
      },
      {
        title: "工程配置",
        level: "advanced",
        items: [
          {
            slug: "tsconfig",
            title: "tsconfig 配置",
            description: "严格检查、语言和模块选项、isolatedModules、paths、输出选项和典型配置。",
          },
          {
            slug: "declaration-files",
            title: "声明文件",
            description: "d.ts 和 @types、declare、给模块补类型、全局声明、环境变量和模块扩展。",
          },
        ],
      },
      {
        title: "整体架构",
        kind: "source",
        level: "advanced",
        items: [
          {
            slug: "source-architecture",
            title: "编译器的整体架构",
            description: "TypeScript 7 的 Go 源码结构、五个阶段、并行和检查器池、Program、模块解析，以及怎么读源码。",
          },
        ],
      },
      {
        title: "从文本到符号",
        kind: "source",
        level: "advanced",
        items: [
          {
            slug: "source-scanner-parser",
            title: "扫描器和解析器",
            description: "token 和 trivia、重新扫描、递归下降和推测解析、节点的位置、出错恢复，以及 7.0 的重新解析和 JSDoc 重解析。",
          },
          {
            slug: "source-binder",
            title: "绑定器：符号和控制流",
            description: "符号和符号表、声明合并的冲突表、控制流图的节点，以及不可达代码。",
          },
        ],
      },
      {
        title: "类型检查器",
        kind: "source",
        level: "advanced",
        items: [
          {
            slug: "source-type-representation",
            title: "检查器：类型是怎么表示的",
            description: "类型编号和标志位、字面量缓存、联合的化简和 7.0 的稳定排序、大小上限、懒计算和循环依赖。",
          },
          {
            slug: "source-assignability",
            title: "检查器：赋值兼容是怎么判断的",
            description: "五种关系、快速判断、结构比较和缓存、递归类型的处理、型变的计算。",
          },
          {
            slug: "source-inference-narrowing",
            title: "检查器：推断和收窄",
            description: "候选的收集和选择、逆变候选、上下文敏感函数的两轮推断，以及沿控制流图的收窄。",
          },
          {
            slug: "source-instantiation",
            title: "泛型实例化和条件类型",
            description: "类型映射器、实例化的缓存和深度上限、条件类型的分布和延迟、尾递归的展开。",
          },
        ],
      },
      {
        title: "输出和编辑器",
        kind: "source",
        level: "advanced",
        items: [
          {
            slug: "source-emitter",
            title: "发射器和转换器",
            description: "转换器流水线、target 和降级链、类型擦除、导入省略、私有字段和模块的改写、声明文件。",
          },
          {
            slug: "source-language-service",
            title: "语言服务",
            description: "tsc --lsp 和 LSP、补全悬停跳转重命名的实现、检查器池、快照和缓存，以及插件和内容映射。",
          },
        ],
      },
      {
        title: "实践",
        kind: "source",
        level: "advanced",
        items: [
          {
            slug: "source-compiler-api",
            title: "动手用编译器 API",
            description: "7.1 的新 API：原理和释放、只用解析器、用检查器做分析、从类型生成文档、生成代码。",
          },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          {
            slug: "interview-ts-basics",
            title: "基础和工程",
            description: "类型基础、对象和函数、联合和收窄、泛型、tsconfig 和声明文件的高频题。",
          },
          {
            slug: "interview-ts-advanced",
            title: "类型编程和手写类型",
            description: "分布式条件类型、infer、型变，以及手写工具类型、元组、字符串和 IsEqual、联合转交叉等经典题。",
          },
          {
            slug: "interview-ts-source",
            title: "编译器源码和类型检查器",
            description: "扫描器、解析器、绑定器、类型表示、赋值关系、泛型实例化、发射器和语言服务的源码题。",
          },
        ],
      },
    ],
  },
  {
    slug: "go",
    title: "Go",
    description: "从语言、标准库和并发，到 HTTP 服务、runtime、性能分析与生产部署。",
    category: "language",
    badge: "Go",
    color: "bg-cyan-700 text-white",
    sections: [
      {
        title: "语言与工具",
        level: "basic",
        items: [
          { slug: "learning-path", title: "Go 学习路线", description: "从语法、标准库和并发开始，走到可观测 HTTP 服务、性能分析、源码阅读和面试设计。" },
          { slug: "installation-and-toolchain", title: "Go 安装、工具链与命令", description: "掌握 go env、格式化、构建、测试、文档、工作区和版本管理，形成可重复的本地开发流程。" },
          { slug: "packages-modules-and-commands", title: "包、模块与 Go 命令", description: "理解 import 路径、导出规则、internal、init、模块版本和多模块工作区。" },
          { slug: "variables-types-and-conversions", title: "变量、类型与转换", description: "掌握零值、声明、常量、整数宽度、浮点误差、别名与类型转换，避免隐式语义。" },
          { slug: "control-flow-functions", title: "控制流、函数与参数", description: "掌握 if、for、switch、defer、可变参数、返回值和函数值，写出容易测试的纯函数。" },
          { slug: "structs-methods-and-interfaces", title: "结构体、方法与接口", description: "用组合、方法集和小接口建模业务对象，理解指针接收者、接口实现和 nil 陷阱。" },
          { slug: "slices-maps-and-generics", title: "切片、Map 与泛型", description: "理解底层数组、容量扩展、nil 集合、map 读写和泛型约束，避免别名数据与并发访问错误。" },
          { slug: "errors-defer-panic", title: "错误处理、Defer、Panic 与 Recover", description: "建立可定位的错误链、资源清理和边界恢复策略，区分业务失败与程序不变量破坏。" },
          { slug: "standard-library-io-json", title: "标准库 I/O、文件与 JSON", description: "掌握 io、os、bufio、encoding/json、time 和 context 的常见组合，写出资源受控的输入输出代码。" },
        ],
      },
      {
        title: "并发与服务端",
        level: "advanced",
        items: [
          { slug: "goroutines-channels-select", title: "Goroutine、Channel 与 Select", description: "理解 goroutine 生命周期、channel 所有权、关闭规则、select 公平性和常见泄漏模式。" },
          { slug: "context-cancellation", title: "Context、取消与截止时间", description: "把请求范围、取消信号、截止时间和少量元数据传递给下游，避免 context 误用和 goroutine 泄漏。" },
          { slug: "sync-atomic-memory-model", title: "sync、原子操作与 Go 内存模型", description: "选择 Mutex、RWMutex、Once、WaitGroup、Pool 和 atomic，理解 happens-before 与数据竞争。" },
          { slug: "http-services", title: "Go HTTP 服务与中间件", description: "使用 net/http 构建可测试的 API，掌握路由、请求体限制、超时、连接复用和优雅停机。" },
          { slug: "networking-and-concurrency", title: "网络编程、连接池与并发边界", description: "理解 TCP、HTTP 客户端、DNS、TLS、连接复用和有界并发，避免连接泄漏与资源耗尽。" },
          { slug: "testing-benchmarks-race", title: "测试、Benchmark 与竞态检测", description: "建立表格测试、子测试、HTTP 集成测试、基准测试、模糊测试和 race 检测的组合流程。" },
          { slug: "modules-build-cross-compile", title: "模块依赖、构建与交叉编译", description: "管理依赖版本、私有模块、构建标签、CGO、静态产物和多平台发布。" },
          { slug: "performance-profiling", title: "性能分析、pprof 与 Trace", description: "用指标、基准、CPU/堆/阻塞 profile 和 runtime trace 定位延迟、分配、锁竞争与 goroutine 泄漏。" },
          { slug: "security-and-production", title: "Go 生产安全、可观测性与部署", description: "覆盖输入校验、认证授权、密钥、日志、指标、信号、容器和回滚，让 Go 服务具备上线条件。" },
          { slug: "project-lab", title: "Go 实战：构建可观测任务 API", description: "用标准库从零实现任务 API，练习模型、存储、并发、测试、指标和优雅停机。" },
        ],
      },
      {
        title: "源码解析",
        level: "advanced",
        kind: "source",
        items: [
          { slug: "source-runtime-scheduler", title: "Go runtime 调度器源码地图", description: "从 G、M、P、run queue 和网络轮询器追踪 goroutine 的创建、阻塞、唤醒与抢占。" },
          { slug: "source-gc", title: "Go 垃圾回收器源码地图", description: "理解三色标记、写屏障、并发标记、清扫和 GC 辅助，解释停顿与分配速率。" },
          { slug: "source-interface-slice-map", title: "interface、slice 与 map 的运行时表示", description: "从接口值、切片描述符、哈希桶和扩容迁移理解常见数据结构的成本与边界。" },
          { slug: "source-http", title: "net/http 与连接复用源码地图", description: "追踪 Server、Transport、连接池、请求体和 HTTP/2 之间的调用边界，定位超时与泄漏。" },
          { slug: "source-compiler", title: "Go 编译器、逃逸分析与链接器源码地图", description: "从词法解析、类型检查、SSA、逃逸分析到链接器，理解源码如何变成可执行文件。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-language", title: "Go 语言、类型与错误处理面试题", description: "用规则、代码和边界条件回答 Go 变量、接口、切片、错误和包系统的高频问题。" },
          { slug: "interview-concurrency", title: "Go 并发与 Context 面试题", description: "覆盖 goroutine 生命周期、channel 关闭、锁、竞态、取消和有界并发设计。" },
          { slug: "interview-http-engineering", title: "Go HTTP 与服务端工程面试题", description: "覆盖超时、连接复用、请求体、错误响应、优雅停机和中间件设计。" },
          { slug: "interview-performance", title: "Go 性能、GC 与排障面试题", description: "用指标、profile、逃逸分析和 GC 机制回答性能优化与线上故障问题。" },
          { slug: "interview-coding-design", title: "Go 手写题与系统设计面试题", description: "练习并发池、限流器、缓存、幂等、优雅停机和可观测服务的实现边界。" },
        ],
      },
    ],
  },
  {
    slug: "rust",
    title: "Rust",
    description: "从所有权、trait 和类型系统，到异步运行时、unsafe、FFI 与生产服务。",
    category: "language",
    badge: "Rs",
    color: "bg-orange-600 text-white",
    sections: [
      {
        title: "语言与 Cargo",
        level: "basic",
        items: [
          { slug: "learning-path", title: "Rust 学习路线", description: "从 Cargo 和所有权开始，走到异步服务、unsafe 边界、源码阅读和生产工程。" },
          { slug: "installation-and-cargo", title: "Rust 安装、工具链与 Cargo", description: "掌握 rustup、rustc、cargo、edition、profile、检查器和可重复构建。" },
          { slug: "crates-modules-workspaces", title: "Crate、Module 与 Workspace", description: "理解 crate 根、模块可见性、use、pub、路径解析和多 crate 工作区。" },
          { slug: "variables-types-control-flow", title: "变量、类型与控制流", description: "掌握不可变绑定、shadowing、标量与复合类型、模式匹配和迭代控制。" },
          { slug: "ownership-borrowing", title: "所有权、借用与生命周期", description: "理解 move、Copy、引用、可变借用、切片和生命周期标注，建立 Rust 内存安全的核心心智模型。" },
          { slug: "structs-enums-patterns", title: "Struct、Enum 与模式匹配", description: "用结构体、枚举、方法和模式匹配表达领域状态，控制构造、变体和不变量。" },
          { slug: "traits-generics-lifetimes", title: "Trait、泛型与生命周期", description: "用 trait 约束行为，用泛型保持静态分发，用 trait object 表达运行时多态，理解对象安全边界。" },
          { slug: "collections-iterators-closures", title: "集合、迭代器与闭包", description: "掌握 Vec、HashMap、String、Iterator、闭包捕获和惰性组合，写出清晰且少复制的处理代码。" },
          { slug: "result-option-error", title: "Option、Result 与错误传播", description: "用 Option 表达缺失，用 Result 表达失败，用 ? 传播上下文，设计可分类、可观测的错误类型。" },
        ],
      },
      {
        title: "并发、异步与工程化",
        level: "advanced",
        items: [
          { slug: "smart-pointers-interior-mutability", title: "Box、Rc、Arc 与内部可变性", description: "理解智能指针的所有权、引用计数、Mutex、RwLock、RefCell、Cell 和 Drop 边界。" },
          { slug: "threads-channels-send-sync", title: "线程、Channel、Send 与 Sync", description: "用所有权传递数据，用 channel 或共享锁组织线程，理解 Send/Sync 自动 trait 和数据竞争边界。" },
          { slug: "async-await-tokio", title: "Async、Future 与 Tokio", description: "理解 Future 惰性、Waker、执行器、任务取消、并发组合和 Tokio 的 I/O、时间与 channel。" },
          { slug: "unsafe-ffi", title: "Unsafe、FFI 与内存不变量", description: "理解 unsafe 能做什么、不能保证什么，设计 C ABI、裸指针、切片转换和安全封装。" },
          { slug: "macros", title: "声明宏、过程宏与派生宏", description: "掌握 macro_rules! 的匹配与展开、卫生性、过程宏 TokenStream 和编译期诊断。" },
          { slug: "io-networking-serde", title: "文件、网络与 Serde", description: "掌握 Read/Write、异步 I/O、TCP/HTTP、序列化契约、请求体限制和超时。" },
          { slug: "testing-benchmark-docs", title: "测试、基准与文档测试", description: "组合单元测试、集成测试、属性测试、criterion 基准、文档测试和并发测试。" },
          { slug: "cargo-features-publishing", title: "Cargo Features、发布与交叉编译", description: "管理 features、workspace、锁文件、MSRV、文档、制品签名和多平台发布。" },
          { slug: "performance-memory-layout", title: "性能、内存布局与借用成本", description: "理解栈堆、布局、零成本抽象、分配、拷贝、迭代器和 profile，避免凭直觉优化。" },
          { slug: "production-web-service", title: "Rust 生产 Web 服务", description: "用 Axum 或 Actix Web 组织路由、状态、错误、认证、数据库、观测、超时和优雅停机。" },
          { slug: "project-lab", title: "Rust 实战：构建类型安全任务 API", description: "从 Cargo workspace 开始构建任务 API，练习领域类型、异步存储、错误契约、测试和部署。" },
        ],
      },
      {
        title: "源码解析",
        level: "advanced",
        kind: "source",
        items: [
          { slug: "source-compiler-borrow-checker", title: "Rust 编译器与借用检查器源码地图", description: "从解析、HIR、类型检查、MIR、借用检查到 LLVM 代码生成，建立 Rustc 源码阅读路径。" },
          { slug: "source-trait-resolution", title: "Trait Resolution 与类型推导源码地图", description: "追踪泛型约束、关联类型、自动 trait、方法查找和单态化，解释常见 trait 错误。" },
          { slug: "source-async-runtime", title: "Future、Waker 与异步运行时源码地图", description: "从 poll、Waker、任务队列、reactor 和 executor 追踪 async/await 的实际执行。" },
          { slug: "source-std-collections", title: "标准集合与迭代器源码地图", description: "从 Vec、HashMap、BTreeMap、VecDeque 和 Iterator 追踪布局、扩容、哈希、借用和迭代器组合。" },
          { slug: "source-tokio", title: "Tokio 任务调度与 I/O 源码地图", description: "沿 Tokio 的 runtime、spawn、channel、timer 和 I/O driver 追踪任务从创建到唤醒的全过程。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-ownership-types", title: "Rust 所有权与类型系统面试题", description: "覆盖 move、borrow、生命周期、Option、Result、enum 和类型状态的高频问法。" },
          { slug: "interview-traits-lifetimes", title: "Rust Trait、泛型与生命周期面试题", description: "覆盖静态分发、动态分发、对象安全、关联类型、Send/Sync 和生命周期约束。" },
          { slug: "interview-concurrency-async", title: "Rust 并发与异步面试题", description: "覆盖线程、channel、Future、Waker、Tokio 任务、取消、背压和阻塞隔离。" },
          { slug: "interview-unsafe-performance", title: "Rust Unsafe、安全封装与性能面试题", description: "覆盖 unsafe 不变量、FFI、内存布局、clone、分配、锁和 profile。" },
          { slug: "interview-coding-design", title: "Rust 手写题与系统设计面试题", description: "练习类型状态、资源池、限流、错误契约、异步任务和可回滚服务设计。" },
        ],
      },
    ],
  },
  // ---------- 计算机基础 ----------
  {
    slug: "network",
    title: "计算机网络",
    description: "分层模型、IP 和路由、TCP、I/O 模型、HTTP、HTTPS、WebSocket、接口设计、缓存、跨域和 Web 安全。",
    category: "cs",
    badge: "Net",
    color: "bg-teal-600 text-white",
    sections: [
      {
        title: "网络基础",
        level: "basic",
        items: [
          {
            slug: "network-layers",
            title: "网络分层模型",
            description: "OSI 七层和 TCP/IP 四层，每层做什么，数据是怎么一层层封装的。",
          },
          {
            slug: "ip-address",
            title: "IP 地址、子网和 NAT",
            description: "IPv4、IPv6、子网和 CIDR、NAT、路由、IP 头部和分片、ICMP、ARP 和 DHCP。",
          },
          {
            slug: "dns",
            title: "DNS 域名解析",
            description: "域名的层级、解析过程、缓存、记录类型和 DNS 调试。",
          },
        ],
      },
      {
        title: "传输层",
        level: "basic",
        items: [
          {
            slug: "tcp-connection",
            title: "TCP 连接：握手和挥手",
            description: "TCP 报文头、三次握手、连接队列、四次挥手、TIME_WAIT，以及粘包和拆包。",
          },
          {
            slug: "udp",
            title: "UDP 和 TCP 的区别",
            description: "UDP 的特点、适用场景，以及和 TCP 的全面对比。",
          },
        ],
      },
      {
        title: "HTTP",
        level: "basic",
        items: [
          {
            slug: "http-messages",
            title: "HTTP 报文、方法和状态码",
            description: "请求和响应的结构、请求方法、幂等性、状态码和 URL。",
          },
          {
            slug: "http-headers",
            title: "常用的 HTTP 头",
            description: "内容协商、Content-Type、分块传输、范围请求和其他常用头。",
          },
          {
            slug: "http-cache",
            title: "HTTP 缓存",
            description: "强缓存、协商缓存、Cache-Control 的指令和缓存策略。",
          },
          {
            slug: "cookie-session-token",
            title: "Cookie、Session 和 Token",
            description: "Cookie 的属性、Session、JWT、双 Token 和 OAuth 2.0。",
          },
          {
            slug: "cors",
            title: "跨域和 CORS",
            description: "同源策略、简单请求和预检请求、带 Cookie 的跨域和其他方案。",
          },
          {
            slug: "https",
            title: "HTTPS 的原理",
            description: "对称和非对称加密、数字签名、证书和 HTTPS 的握手过程。",
          },
        ],
      },
      {
        title: "传输层原理",
        level: "advanced",
        items: [
          {
            slug: "tcp-reliability",
            title: "TCP 的可靠传输和拥塞控制",
            description: "重传、滑动窗口、流量控制、拥塞控制、Nagle 和队头阻塞。",
          },
          {
            slug: "io-models",
            title: "网络 I/O 模型",
            description: "阻塞和非阻塞、select、poll 和 epoll、水平和边缘触发、异步 I/O、Reactor 和 Node.js。",
          },
        ],
      },
      {
        title: "协议演进",
        level: "advanced",
        items: [
          {
            slug: "http-versions",
            title: "HTTP/1.1、HTTP/2 和 HTTP/3",
            description: "长连接、多路复用、头部压缩、QUIC 和连接迁移。",
          },
          {
            slug: "tls-in-depth",
            title: "TLS 握手的细节",
            description: "TLS 1.2 和 1.3 的握手、前向保密、会话恢复、0-RTT、SNI、HSTS。",
          },
          {
            slug: "websocket",
            title: "WebSocket 协议",
            description: "握手和 Sec-WebSocket-Accept、帧格式、掩码、关闭码、代理和扩容，以及安全问题。",
          },
        ],
      },
      {
        title: "网络架构",
        level: "advanced",
        items: [
          {
            slug: "cdn-and-proxy",
            title: "CDN、反向代理和负载均衡",
            description: "CDN 的调度和回源、正向代理和反向代理、四层和七层负载均衡。",
          },
          {
            slug: "proxy-and-tunnel",
            title: "代理、隧道和 VPN",
            description: "HTTP 代理和 CONNECT 隧道、抓包代理、SOCKS5、PAC 和环境变量、VPN、SSH 端口转发。",
          },
          {
            slug: "routing-protocols",
            title: "路由协议：RIP、OSPF 和 BGP",
            description: "自治系统、距离向量和计数到无穷、链路状态、BGP 和路由劫持、Anycast。",
          },
        ],
      },
      {
        title: "安全",
        level: "advanced",
        items: [
          {
            slug: "web-security",
            title: "Web 安全",
            description: "XSS、CSRF、点击劫持、中间人攻击、SSRF 和安全响应头。",
          },
        ],
      },
      {
        title: "实践",
        level: "advanced",
        items: [
          {
            slug: "api-styles",
            title: "REST、RPC 和 GraphQL",
            description: "REST 的设计约定、游标分页和幂等键，gRPC 和 Protocol Buffers，tRPC，GraphQL 和 N+1。",
          },
          {
            slug: "request-lifecycle",
            title: "一次请求的完整过程",
            description: "从输入地址到收到响应，每一步耗时在哪里。",
          },
          {
            slug: "network-performance",
            title: "网络性能优化",
            description: "减少往返、减少体积、利用缓存和调整加载优先级。",
          },
          {
            slug: "network-tools",
            title: "网络调试工具",
            description: "curl、dig、ping、traceroute、openssl、抓包和代理工具。",
          },
        ],
      },
      {
        title: "网络源码解析",
        kind: "source",
        level: "advanced",
        items: [
          {
            slug: "source-http-pipeline",
            title: "HTTP 协议栈与流式处理",
            description: "从字节流解析请求和响应，追踪 HTTP/1.1、HTTP/2、HTTP/3 的帧、复用、背压和连接复用。",
          },
          {
            slug: "source-tcp-state-machine",
            title: "TCP 连接状态机与可靠传输",
            description: "SYN 队列、序列号、确认、重传、窗口、拥塞控制和关闭状态，按报文追踪内核状态变化。",
          },
          {
            slug: "source-reactor-event-loop",
            title: "Reactor、epoll 与 Node.js I/O",
            description: "就绪通知、水平和边缘触发、事件循环、线程池、背压和零拷贝的实现边界。",
          },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          {
            slug: "interview-network-basics",
            title: "网络基础和 TCP",
            description: "分层、IP、路由、DNS、TCP、UDP 和 I/O 模型的高频题。",
          },
          {
            slug: "interview-http",
            title: "HTTP 和 HTTPS",
            description: "报文、状态码、缓存、Cookie、HTTP 版本、HTTPS、WebSocket 和接口设计的高频题。",
          },
          {
            slug: "interview-network-practice",
            title: "跨域、安全和性能",
            description: "CORS、Web 安全、CDN、代理和网络性能优化的高频题。",
          },
          {
            slug: "interview-network-source",
            title: "协议栈和 I/O 源码题",
            description: "HTTP 解析、TCP 状态机、epoll、背压、零拷贝和 Node.js 事件循环的原理题。",
          },
        ],
      },
    ],
  },
  {
    slug: "algorithms",
    title: "数据结构和算法",
    description: "复杂度、常用数据结构、排序和查找、算法思想和高频算法题。",
    category: "cs",
    badge: "Algo",
    color: "bg-rose-600 text-white",
    sections: [
      {
        title: "入门",
        level: "basic",
        items: [
          {
            slug: "complexity",
            title: "复杂度分析",
            description: "时间和空间复杂度、常见的复杂度、均摊分析，以及 JS 内置方法的开销。",
          },
          {
            slug: "recursion",
            title: "递归",
            description: "基线条件、调用栈、记忆化、递归转迭代和分治的思路。",
          },
        ],
      },
      {
        title: "线性结构",
        level: "basic",
        items: [
          {
            slug: "arrays-and-strings",
            title: "数组和字符串",
            description: "前缀和、差分、原地修改、矩阵操作和字符串的常用处理。",
          },
          {
            slug: "linked-list",
            title: "链表",
            description: "单链表和双链表、虚拟头节点、反转、快慢指针和合并。",
          },
          {
            slug: "stack-and-queue",
            title: "栈和队列",
            description: "括号匹配、撤销重做、表达式求值、队列的实现和限流。",
          },
          {
            slug: "hash-table",
            title: "哈希表",
            description: "哈希函数、冲突处理、扩容，以及计数、分组、两数之和等用法。",
          },
        ],
      },
      {
        title: "树和堆",
        level: "basic",
        items: [
          {
            slug: "binary-tree",
            title: "二叉树和遍历",
            description: "前中后序和层序遍历、递归和迭代写法，以及常见的树操作。",
          },
          {
            slug: "binary-search-tree",
            title: "二叉搜索树",
            description: "查找、插入、删除、验证，AVL 树的旋转、红黑树的规则，以及 B+ 树。",
          },
          {
            slug: "heap",
            title: "堆和优先队列",
            description: "上浮下沉、建堆、Top K、合并有序序列和数据流的中位数。",
          },
        ],
      },
      {
        title: "基础算法",
        level: "basic",
        items: [
          {
            slug: "sorting",
            title: "排序算法",
            description: "冒泡、插入、希尔、归并、快速、堆排序，计数、桶和基数排序，稳定性和 JS 的 sort。",
          },
          {
            slug: "binary-search",
            title: "二分查找",
            description: "查找边界的写法、旋转数组，以及二分答案。",
          },
          {
            slug: "bit-manipulation",
            title: "位运算",
            description: "JS 位运算的 32 位限制、常用技巧、异或、位掩码和枚举子集。",
          },
          {
            slug: "math-algorithms",
            title: "常用的数学算法",
            description: "最大公约数、质数筛、取模和快速幂、大数运算、组合数、蓄水池抽样、按权重随机和进制转换。",
          },
        ],
      },
      {
        title: "算法思想",
        level: "advanced",
        items: [
          {
            slug: "divide-and-conquer",
            title: "分治",
            description: "主定理、逆序对、最大子数组和、合并 K 个有序链表和给表达式加括号。",
          },
          {
            slug: "two-pointers-and-sliding-window",
            title: "双指针和滑动窗口",
            description: "相向和同向双指针，固定和可变长度的滑动窗口。",
          },
          {
            slug: "backtracking",
            title: "回溯",
            description: "决策树、排列、组合、子集、剪枝和去重，以及 N 皇后。",
          },
          {
            slug: "greedy",
            title: "贪心",
            description: "贪心的正确性、区间调度、跳跃游戏，以及贪心失效的情况。",
          },
          {
            slug: "dynamic-programming",
            title: "动态规划",
            description: "状态和转移方程、记忆化和递推、背包、最长子序列和编辑距离。",
          },
          {
            slug: "dynamic-programming-advanced",
            title: "动态规划进阶",
            description: "空间压缩、还原方案、股票系列的状态机、区间 DP、状态压缩和树形 DP。",
          },
        ],
      },
      {
        title: "图",
        level: "advanced",
        items: [
          {
            slug: "graph",
            title: "图的表示和遍历",
            description: "邻接表、BFS 和 DFS、岛屿数量、环检测和拓扑排序。",
          },
          {
            slug: "shortest-path",
            title: "最短路径和最小生成树",
            description: "BFS、Dijkstra、Bellman-Ford、Floyd，以及 Kruskal 和 Prim。",
          },
          {
            slug: "union-find",
            title: "并查集",
            description: "路径压缩、按大小合并，以及连通分量和冗余连接。",
          },
        ],
      },
      {
        title: "进阶结构",
        level: "advanced",
        items: [
          {
            slug: "trie",
            title: "字典树",
            description: "插入、查找、前缀补全和敏感词过滤。",
          },
          {
            slug: "string-matching",
            title: "字符串匹配",
            description: "暴力匹配、KMP 和 next 数组、Rabin-Karp 和前缀哈希，以及其他字符串算法。",
          },
          {
            slug: "segment-tree-and-fenwick",
            title: "线段树和树状数组",
            description: "lowbit 和树状数组、线段树、懒标记、离散化计数，以及虚拟列表里的应用。",
          },
          {
            slug: "monotonic-stack-queue",
            title: "单调栈和单调队列",
            description: "下一个更大元素、柱状图最大矩形、接雨水和滑动窗口最大值。",
          },
          {
            slug: "lfu-bloom-skiplist",
            title: "LFU、布隆过滤器和跳表",
            description: "O(1) 的 LFU 缓存、布隆过滤器的原理和参数、跳表的实现，以及它们在实际系统里的用法。",
          },
        ],
      },
      {
        title: "前端里的算法",
        level: "advanced",
        items: [
          {
            slug: "frontend-algorithms",
            title: "前端里的算法",
            description: "虚拟 DOM 的 diff、最长递增子序列、树形数据处理、虚拟列表和模糊匹配。",
          },
        ],
      },
      {
        title: "数据结构源码解析",
        kind: "source",
        level: "advanced",
        items: [
          {
            slug: "source-hash-table",
            title: "哈希表：寻址、冲突与扩容",
            description: "从哈希函数和桶数组开始，实现链地址法与开放寻址，分析负载因子、删除和扩容迁移。",
          },
          {
            slug: "source-heap",
            title: "堆与优先队列的实现",
            description: "按数组下标维护完全二叉树，解析上浮、下沉、线性建堆、Top K 和优先队列的工程取舍。",
          },
          {
            slug: "source-graph-traversal",
            title: "图遍历、最短路与拓扑排序",
            description: "从邻接表到 BFS、DFS、拓扑排序和 Dijkstra，沿队列、栈、优先队列追踪状态变化。",
          },
          {
            slug: "source-lru-cache",
            title: "LRU 缓存：哈希表加双向链表",
            description: "解析 O(1) 查询和淘汰的组合结构，覆盖哨兵节点、容量边界、更新顺序和并发访问注意事项。",
          },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          {
            slug: "interview-algo-linear",
            title: "数组、链表、栈和哈希",
            description: "线性结构、位运算和字符串匹配的高频算法题。",
          },
          {
            slug: "interview-algo-tree",
            title: "树、堆和图",
            description: "树、平衡树、堆、图和区间查询的高频算法题。",
          },
          {
            slug: "interview-algo-paradigms",
            title: "双指针、回溯、贪心、动态规划和分治",
            description: "算法思想类的高频算法题，包括状态机、区间、树形 DP 和分治。",
          },
          {
            slug: "interview-algo-source",
            title: "数据结构实现和复杂度",
            description: "哈希表、堆、图、LRU、二分边界和复杂度证明的源码与设计题。",
          },
        ],
      },
    ],
  },
  // ---------- 后端 ----------
  {
    slug: "os-architecture",
    title: "操作系统与计算机组成",
    description: "从二进制、CPU、缓存和指令，到进程、虚拟内存、文件系统、调度、I/O、虚拟化与内核源码。",
    category: "cs",
    badge: "OS",
    color: "bg-slate-800 text-white",
    sections: [
      {
        title: "学习路线",
        level: "basic",
        items: [
          { slug: "learning-path", title: "操作系统与计算机组成学习路线", description: "按硬件执行、内存、进程、系统调用、文件、调度、虚拟化和源码顺序建立系统心智模型。" },
        ],
      },
      {
        title: "计算机组成基础",
        level: "basic",
        items: [
          { slug: "data-representation", title: "数据表示、编码与内存布局", description: "掌握进制、补码、浮点、Unicode、端序、对齐和跨语言序列化边界。" },
          { slug: "cpu-pipeline", title: "CPU、指令、流水线与分支预测", description: "理解寄存器、ISA、流水线、乱序执行、分支预测、内存序和性能测量。" },
          { slug: "memory-hierarchy", title: "缓存、TLB 与内存层次", description: "从寄存器、缓存、DRAM 到 NUMA，掌握局部性、cache line、伪共享和 TLB。" },
          { slug: "processes-threads", title: "进程、线程与地址空间", description: "理解进程资源、线程共享、上下文切换、fork/exec、退出回收和系统观察工具。" },
          { slug: "syscalls-and-kernel-boundary", title: "系统调用与用户态/内核态", description: "掌握系统调用入口、文件描述符、错误码、用户指针验证和权限边界。" },
        ],
      },
      {
        title: "操作系统工程",
        level: "advanced",
        items: [
          { slug: "virtual-memory-paging", title: "虚拟内存、分页与缺页", description: "理解页表、TLB、缺页、写时复制、mmap、交换和容器内存限制。" },
          { slug: "cpu-scheduling", title: "CPU 调度与负载均衡", description: "掌握任务状态、抢占、优先级、公平、实时、亲和性和调度指标。" },
          { slug: "synchronization-deadlocks", title: "同步、死锁与并发内核", description: "用锁、原子、条件变量和内存序保护不变量，排查死锁、活锁和饥饿。" },
          { slug: "ipc-and-sockets", title: "IPC、管道与套接字", description: "比较管道、共享内存、信号、Unix socket、TCP/UDP 和协议生命周期。" },
          { slug: "filesystems-persistence", title: "文件系统、页缓存与持久化", description: "理解 inode、目录、文件描述、页缓存、fsync、日志和备份一致性。" },
          { slug: "io-interrupts", title: "I/O、中断、DMA 与事件通知", description: "追踪设备、驱动、中断、DMA、阻塞/非阻塞、背压和 I/O 排障。" },
          { slug: "networking-sockets", title: "网络栈与 Socket 编程", description: "理解连接生命周期、TCP 缓冲、拥塞、epoll、UDP、重传和抓包排障。" },
          { slug: "protection-security", title: "权限、保护与操作系统安全", description: "覆盖地址隔离、权限、能力、沙箱、审计、设备和最小特权。" },
          { slug: "virtualization-containers", title: "虚拟化、容器与资源隔离", description: "比较虚拟机和容器，理解 namespace、cgroup、capability、seccomp、网络与生命周期。" },
          { slug: "boot-link-load", title: "启动、链接与程序加载", description: "从固件、引导、内核启动到 ELF、动态链接、ABI、栈和运行时入口。" },
          { slug: "performance-and-profiling", title: "系统性能分析与 Profiling", description: "用 USE、采样、火焰图、perf、eBPF、strace 和资源时间线定位瓶颈。" },
        ],
      },
      {
        title: "源码解析",
        kind: "source",
        level: "advanced",
        items: [
          { slug: "source-xv6-process", title: "xv6 进程、系统调用与调度源码", description: "沿系统调用入口、进程表、上下文切换、睡眠唤醒和调度器追踪执行状态。" },
          { slug: "source-xv6-vm", title: "xv6 页表与虚拟内存源码", description: "追踪页表创建、物理页分配、用户指针、fork、exec 和缺页边界。" },
          { slug: "source-xv6-fs", title: "xv6 文件系统与日志源码", description: "从路径解析、inode、块缓存、日志提交到崩溃恢复理解持久化不变量。" },
          { slug: "source-xv6-scheduler", title: "xv6 调度器与并发源码", description: "围绕进程状态、锁、上下文、睡眠唤醒和时间片阅读教学内核实现。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-os", title: "操作系统面试题", description: "覆盖进程线程、缺页、系统调用、死锁、缓存和调度的高频问题。" },
          { slug: "interview-architecture", title: "计算机组成与性能面试题", description: "覆盖 ABI、缓存 miss、分支预测、链接方式、容器与虚拟机边界。" },
        ],
      },
    ],
  },
  {
    slug: "nodejs",
    title: "Node.js",
    description: "从运行时、模块和异步 I/O 到 HTTP 服务、流、线程、性能与生产部署。",
    category: "language",
    badge: "Node",
    color: "bg-green-600 text-white",
    sections: [
      {
        title: "基础",
        level: "basic",
        items: [
          {
            slug: "learning-path",
            title: "Node.js 学习路线",
            description: "用一个可运行的服务串起运行时、模块、文件、异步、HTTP、测试和部署，明确每一步的完成标准。",
          },
          {
            slug: "runtime-and-cli",
            title: "运行时与命令行",
            description: "Node.js 进程、全局对象、脚本执行、命令行参数、标准输入输出和常用诊断参数。",
          },
          {
            slug: "modules",
            title: "CommonJS、ESM 与模块解析",
            description: "require、import、导出、模块缓存、package.json 的 type、条件导出和 CJS/ESM 互操作。",
          },
          {
            slug: "package-json-and-npm",
            title: "package.json、npm 与依赖管理",
            description: "依赖字段、锁文件、scripts、版本范围、npm exec、发布包和供应链边界。",
          },
          {
            slug: "process-and-environment",
            title: "进程、环境变量与配置",
            description: "process、环境变量、信号、退出码、配置校验和本地与生产环境的差异。",
          },
          {
            slug: "fs-path-and-os",
            title: "文件系统、路径与操作系统",
            description: "path、fs/promises、目录遍历、文件句柄、权限、临时文件和跨平台路径。",
          },
          {
            slug: "buffers-and-encoding",
            title: "Buffer、编码与二进制数据",
            description: "字节、字符串编码、Buffer 视图、TypedArray、Base64、文件和网络数据的转换。",
          },
          {
            slug: "core-apis",
            title: "核心内置模块速查",
            description: "events、timers、url、util、readline、net、dns、crypto、zlib 和诊断 API 的职责与选型。",
          },
          {
            slug: "async-programming",
            title: "回调、Promise 与 async/await",
            description: "异步控制流、并发限制、取消、超时、组合 Promise 和资源清理。",
          },
          {
            slug: "errors-and-debugging",
            title: "错误处理与调试",
            description: "同步异常、Promise rejection、错误类型、错误边界、日志和 Inspector 调试流程。",
          },
        ],
      },
      {
        title: "进阶",
        level: "advanced",
        items: [
          {
            slug: "event-loop-and-libuv",
            title: "事件循环、libuv 与线程池",
            description: "六个阶段、微任务、I/O 多路复用、线程池、事件循环阻塞和调度选择。",
          },
          {
            slug: "streams-and-backpressure",
            title: "Stream 与背压",
            description: "Readable、Writable、Duplex、Transform、pipeline、highWaterMark、异步迭代和背压传播。",
          },
          {
            slug: "http-server",
            title: "HTTP 服务器",
            description: "http.createServer、请求体、响应头、超时、Keep-Alive、静态文件和优雅关闭。",
          },
          {
            slug: "fetch-and-http-client",
            title: "fetch、Undici 与 HTTP 客户端",
            description: "请求生命周期、响应流、AbortController、超时、重试、连接复用和客户端封装。",
          },
          {
            slug: "http2-tls-and-websocket",
            title: "HTTP/2、TLS 与实时连接",
            description: "HTTPS、HTTP/2 stream、证书、ALPN、WebSocket 边界和连接排空。",
          },
          {
            slug: "crypto-compression-and-dns",
            title: "加密、压缩与 DNS",
            description: "crypto、TLS、zlib、DNS 解析、随机数、密钥材料和资源限制。",
          },
          {
            slug: "routing-and-middleware",
            title: "路由、中间件与服务分层",
            description: "从原生 http 设计路由、认证、校验、错误边界和可组合的中间件链。",
          },
          {
            slug: "worker-threads",
            title: "worker_threads 与并行计算",
            description: "Worker、消息、transferList、SharedArrayBuffer、任务池和 CPU 密集型任务隔离。",
          },
          {
            slug: "child-processes",
            title: "子进程、exec、spawn 与 IPC",
            description: "运行外部命令、stdio、信号、退出状态、fork、IPC 和命令注入防护。",
          },
          {
            slug: "cluster-and-process-model",
            title: "多进程、cluster 与扩展模型",
            description: "进程隔离、cluster、端口共享、状态外置、负载均衡和多实例故障边界。",
          },
          {
            slug: "typescript-and-node",
            title: "TypeScript、类型声明与 Node.js",
            description: "Node 类型、模块解析、构建产物、运行时边界、source map 和发布类型。",
          },
          {
            slug: "testing",
            title: "测试：node:test、Mock 与集成测试",
            description: "单元、集成和端到端测试，测试隔离、异步断言、临时资源和覆盖率策略。",
          },
          {
            slug: "performance-and-memory",
            title: "性能、内存与诊断",
            description: "事件循环延迟、CPU profile、堆快照、内存泄漏、GC、基准测试和性能预算。",
          },
          {
            slug: "security",
            title: "Node.js 安全",
            description: "路径穿越、命令注入、原型污染、SSRF、认证授权、密钥和依赖供应链。",
          },
          {
            slug: "observability-and-shutdown",
            title: "日志、指标、链路与优雅退出",
            description: "结构化日志、AsyncLocalStorage、健康检查、信号处理、超时和故障诊断。",
          },
          {
            slug: "deployment-and-architecture",
            title: "生产部署与服务架构",
            description: "进程模型、容器、反向代理、无状态服务、滚动发布、扩缩容和回滚。",
          },
          {
            slug: "database-and-cache",
            title: "数据库、连接池与缓存",
            description: "连接池、事务、超时、重试、缓存一致性、幂等和消息边界。",
          },
        ],
      },
      {
        title: "源码解析",
        kind: "source",
        level: "advanced",
        items: [
          {
            slug: "source-startup",
            title: "Node.js 启动流程",
            description: "从命令行入口到 Environment、Isolate、Bootstrap 和用户脚本执行，建立源码阅读地图。",
          },
          {
            slug: "source-module-loader",
            title: "模块加载器源码",
            description: "CommonJS 加载、ESM 解析、ModuleWrap、模块缓存和 package exports 的执行路径。",
          },
          {
            slug: "source-event-loop",
            title: "事件循环与 libuv 源码",
            description: "uv_loop_t、poller、watcher、线程池和 MakeCallback 如何把系统事件交给 JavaScript。",
          },
          {
            slug: "source-streams",
            title: "Stream 状态机与背压源码",
            description: "ReadableState、WritableState、缓冲队列、写入返回值和 pipeline 的错误传播。",
          },
          {
            slug: "source-http",
            title: "HTTP 栈与 Undici 源码",
            description: "llhttp、IncomingMessage、ServerResponse、Agent 连接池和 fetch 的客户端管线。",
          },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          {
            slug: "interview-runtime",
            title: "运行时、事件循环与并发",
            description: "事件循环、线程池、微任务、阻塞、Worker 和高并发服务的高频问题。",
          },
          {
            slug: "interview-modules",
            title: "模块、npm 与工程化",
            description: "CJS/ESM、解析、缓存、package exports、依赖版本和发布包的高频问题。",
          },
          {
            slug: "interview-http-streams",
            title: "HTTP、Stream 与服务端设计",
            description: "请求处理、背压、超时、连接复用、上传下载和中间件设计题。",
          },
          {
            slug: "interview-performance-security",
            title: "性能、内存、测试与安全",
            description: "CPU、堆、泄漏、测试隔离、命令注入、SSRF 和生产排查题。",
          },
          {
            slug: "interview-design-and-coding",
            title: "Node.js 手写与系统设计",
            description: "限流器、并发池、缓存、任务队列、优雅关闭和可观测服务的综合题。",
          },
        ],
      },
    ],
  },
  {
    slug: "java",
    title: "Java",
    description: "从 Java 语言、标准库和并发，到 JVM、Spring Boot、数据访问与生产交付。",
    category: "language",
    badge: "Java",
    color: "bg-orange-700 text-white",
    sections: [
      {
        title: "语言与标准库",
        level: "basic",
        items: [
          { slug: "learning-path", title: "Java 学习路线", description: "按语言、集合、并发、JVM、Spring Boot 和工程化顺序学习，以任务 API 验证每一阶段。" },
          { slug: "jdk-and-first-program", title: "JDK、JRE、JVM 与第一个 Java 程序", description: "安装和核对 JDK，理解源文件、字节码、类路径、包名、JAR 和编译目标。" },
          { slug: "types-and-operators", title: "Java 类型、装箱与运算符", description: "原始类型、引用语义、局部变量、类型转换、自动装箱、整数溢出和空值。" },
          { slug: "control-flow-and-methods", title: "控制流、方法与参数传递", description: "分支、循环、switch 表达式、重载、可变参数和 Java 的按值传递。" },
          { slug: "strings-and-numbers", title: "字符串、编码与精确计算", description: "String、字符串池、Unicode、StringBuilder 和 BigDecimal 的取值与舍入。" },
          { slug: "object-oriented-programming", title: "Java 面向对象与对象契约", description: "类、构造器、继承、多态、接口、组合、访问控制和 equals/hashCode 契约。" },
          { slug: "arrays-enums-records", title: "数组、枚举、Record 与 Sealed 类型", description: "数组拷贝、枚举状态机、浅不可变记录类、密封层级和模式匹配。" },
          { slug: "exceptions-and-resources", title: "Java 异常与资源管理", description: "受检异常、异常链、try-with-resources、关闭顺序和中断处理。" },
          { slug: "generics", title: "Java 泛型、通配符与类型擦除", description: "泛型不变性、PECS、上下界、桥接方法、原始类型和堆污染。" },
          { slug: "collections", title: "Java 集合选型与操作速查", description: "List、Set、Map、Deque、哈希表、排序、不可修改视图与迭代行为。" },
          { slug: "lambdas-and-streams", title: "Lambda、函数接口与 Stream API", description: "函数接口、方法引用、惰性流水线、分组聚合、并行流与归约约束。" },
          { slug: "standard-library-and-io", title: "Java 常用标准库与 I/O", description: "Optional、java.time、正则、Path、Files、字节流、字符流和 NIO。" },
        ],
      },
      {
        title: "并发编程",
        level: "advanced",
        items: [
          { slug: "threads-and-synchronization", title: "Java 线程、同步与锁", description: "Thread、Runnable、Callable、线程中断、监视器、显式锁和条件等待。" },
          { slug: "java-memory-model", title: "Java 内存模型与 happens-before", description: "可见性、原子性、有序性、安全发布、volatile、CAS、Atomic 与 LongAdder。" },
          { slug: "thread-pools", title: "Java 线程池与任务拒绝", description: "ThreadPoolExecutor 的提交顺序、有界队列、拒绝策略、容量设置和线程池关闭。" },
          { slug: "completable-future", title: "CompletableFuture 异步组合", description: "异步执行器、依赖组合、错误处理、超时、取消与并发预算。" },
          { slug: "concurrent-collections", title: "Java 并发容器与协调器", description: "ConcurrentHashMap、BlockingQueue、CopyOnWriteArrayList、Semaphore 和 CountDownLatch。" },
          { slug: "virtual-threads", title: "虚拟线程、Scoped Values 与结构化并发", description: "虚拟线程的适用场景、载体线程、JDK 21 与 25 的差异、资源限流和预览 API。" },
        ],
      },
      {
        title: "JVM 与性能",
        level: "advanced",
        items: [
          { slug: "annotations-reflection-and-proxies", title: "Java 注解、反射与动态代理", description: "注解保留策略、反射元数据、模块访问控制、JDK Proxy 和 APT。" },
          { slug: "modules-and-class-loading", title: "Java 类加载与模块系统", description: "加载、链接、初始化、类加载器隔离、双亲委派和 JPMS 的 exports 与 opens。" },
          { slug: "jvm-memory-and-bytecode", title: "JVM 内存区域与字节码", description: "堆、栈、方法区、元空间、直接内存和 javap 指令读法。" },
          { slug: "jvm-execution-and-startup", title: "HotSpot 执行引擎、JIT 与启动优化", description: "解释执行、分层编译、内联、逃逸分析、CDS、JMH 和本地代码边界。" },
          { slug: "garbage-collection", title: "JVM 垃圾回收与 GC 日志", description: "可达性、引用类型、回收算法、G1、ZGC、Shenandoah 和停顿分析。" },
          { slug: "jvm-diagnostics", title: "Java 生产排障与 JVM 诊断工具", description: "从 CPU、卡死、堆增长和原生内存症状出发，使用 JFR、jcmd、jstack 与 dump 定位。" },
        ],
      },
      {
        title: "Spring 与服务端",
        level: "advanced",
        items: [
          { slug: "java-http-and-servlet", title: "Java HTTP 服务与 Servlet 容器", description: "JDK HTTP 服务、Servlet 生命周期、Filter、Listener、异步请求和线程边界。" },
          { slug: "spring-boot", title: "Spring Boot 启动、配置与 Actuator", description: "应用入口、Starter、自动配置、配置绑定、Profiles、健康端点和启动诊断。" },
          { slug: "spring-core", title: "Spring IoC、依赖注入与 AOP", description: "Bean 注册与生命周期、作用域、构造注入、代理、切点与自调用。" },
          { slug: "spring-mvc-and-validation", title: "Spring MVC 请求处理与参数校验", description: "控制器、参数绑定、Jakarta Validation、Problem Details、分页与接口测试。" },
          { slug: "spring-security", title: "Spring Security 认证、授权与 OAuth 2.0", description: "安全过滤链、密码存储、Session、CSRF、资源服务器、JWT 校验与对象级授权。" },
          { slug: "jdbc-and-connection-pools", title: "JDBC、连接池与 SQL 执行", description: "PreparedStatement、ResultSet、连接归还、批处理、超时预算和池容量诊断。" },
          { slug: "jpa-and-transactions", title: "JPA、Hibernate 与 Spring 事务", description: "实体状态、持久化上下文、N+1、锁、隔离级别、传播、回滚和事务边界。" },
          { slug: "serialization-and-json", title: "Java 序列化、Jackson 与 JSON 契约", description: "DTO、序列化格式、日期与金额、未知字段策略、兼容性和输入边界。" },
          { slug: "cache-and-redis", title: "Java 缓存与 Redis 一致性", description: "本地与分布式缓存、Cache-Aside、空值、热点重建、缓存一致性及监控。" },
          { slug: "messaging", title: "Java 消息队列、Kafka 与 RabbitMQ", description: "消费确认、顺序、投递语义、重试、死信、事务发件箱与幂等消费。" },
          { slug: "api-and-networking", title: "REST、GraphQL、gRPC 与实时通信", description: "协议选型、接口版本、SSE、WebSocket、上传下载、连接复用和请求截止时间。" },
          { slug: "distributed-java", title: "Java 微服务、容错与分布式一致性", description: "服务发现、配置、熔断、限流、幂等、重试、补偿与链路追踪。" },
        ],
      },
      {
        title: "工程化与生产",
        level: "advanced",
        items: [
          { slug: "maven-and-gradle", title: "Maven、Gradle 与 Java 多模块构建", description: "生命周期、依赖范围、BOM、Toolchain、Wrapper、多模块和版本冲突。" },
          { slug: "testing", title: "Java 测试、JUnit、Mockito 与 Testcontainers", description: "单元、切片、集成、契约与性能测试，包含真实依赖、确定性和 CI 分层。" },
          { slug: "production-and-observability", title: "Java 容器部署、可观测性与回滚", description: "容器资源、Kubernetes 探针、优雅停机、指标日志 Trace、灰度和供应链。" },
          { slug: "version-migration", title: "Java 版本升级、兼容性与迁移", description: "从 Java 8、11、17 跨到 21 或 25，盘点字节码、模块、Jakarta、预览特性和回滚。" },
          { slug: "project-lab", title: "Java 实战：从零构建任务 API", description: "从空目录构建 Spring Boot 任务 API，练习验证、错误契约、单元测试、HTTP 验收和打包。" },
        ],
      },
      {
        title: "源码",
        kind: "source",
        items: [
          { slug: "source-hashmap", title: "OpenJDK HashMap 源码", description: "沿 hash、putVal、getNode、树化与 resize 理解哈希表的行为。" },
          { slug: "source-concurrent-hash-map", title: "OpenJDK ConcurrentHashMap 源码", description: "空桶 CAS、桶级同步、读取发布、计数、树桶与协同扩容。" },
          { slug: "source-aqs", title: "ReentrantLock 与 AQS 源码", description: "同步状态、获取与释放、等待队列、LockSupport、公平性和 Condition。" },
          { slug: "source-executors", title: "ThreadPoolExecutor 源码", description: "ctl、execute、addWorker、getTask、runWorker 与关闭状态迁移。" },
          { slug: "source-completable-future", title: "CompletableFuture 源码", description: "结果编码、完成节点、回调触发、同步或异步分支和异常传播。" },
          { slug: "source-hotspot-class-loading", title: "HotSpot 类加载源码地图", description: "从 Java ClassLoader 到 ClassFileParser、Klass 定义、链接与初始化。" },
          { slug: "source-hotspot-gc", title: "HotSpot G1 垃圾回收源码地图", description: "区域分配、年轻代疏散、写屏障、标记、Remembered Set 与 GC 日志。" },
          { slug: "source-spring-container", title: "Spring IoC 容器源码", description: "BeanDefinition、refresh、后处理器、实例化、依赖填充与初始化。" },
          { slug: "source-spring-aop", title: "Spring AOP 代理源码", description: "从自动代理创建器到 Advisor、拦截器链、JDK 与 CGLIB 代理。" },
          { slug: "source-spring-boot", title: "Spring Boot 启动与自动配置源码", description: "SpringApplication、Environment、应用上下文、自动配置导入和事件。" },
          { slug: "source-spring-mvc", title: "Spring MVC 请求派发源码", description: "跟踪 DispatcherServlet、HandlerMapping、HandlerAdapter、参数解析和返回值处理。" },
          { slug: "source-hibernate", title: "Hibernate Session 与事务源码", description: "持久化上下文、一级缓存、脏检查、flush、动作队列和事务提交。" },
          { slug: "source-netty", title: "Netty EventLoop 与 ChannelPipeline 源码", description: "Channel 注册、Selector、事件循环、流水线、引用计数和写入积压。" },
          { slug: "source-junit", title: "JUnit Platform 与 Jupiter 运行源码", description: "从 Launcher 发现测试，到 TestEngine、测试描述符、扩展与监听器。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-language", title: "Java 语法、对象和泛型面试题", description: "按值传递、装箱、字符串、不可变、record、重载重写、异常与擦除。" },
          { slug: "interview-collections", title: "Java 集合与哈希面试题", description: "HashMap 扩容、相等契约、ArrayList、排序、不可修改列表和并发集合。" },
          { slug: "interview-concurrency", title: "Java 并发与线程池面试题", description: "happens-before、锁、CAS、中断、线程池、异步组合和虚拟线程。" },
          { slug: "interview-jvm", title: "JVM、GC 与 Java 性能面试题", description: "内存模型边界、类加载、JIT、回收器和生产排查路径。" },
          { slug: "interview-spring", title: "Spring、MVC 与安全面试题", description: "Bean 生命周期、代理、自动配置、请求绑定、认证与授权。" },
          { slug: "interview-data", title: "Java 数据访问与分布式面试题", description: "JDBC、数据库事务、N+1、缓存、消息重试、幂等及微服务。" },
          { slug: "interview-coding", title: "Java 手写题与边界测试", description: "手写 LRU、聚合器、线程安全计数、限并发任务和资源控制。" },
          { slug: "interview-production", title: "Java 生产场景与系统设计面试题", description: "延迟、内存、连接池、灰度、优雅停机和任务服务设计。" },
        ],
      },
    ],
  },
  {
    slug: "database",
    title: "数据库",
    description: "从关系模型、SQL、索引和事务，到 PostgreSQL、MySQL、Redis、复制、备份与生产排障。",
    category: "backend",
    badge: "DB",
    color: "bg-cyan-600 text-white",
    sections: [
      {
        title: "学习路线",
        level: "basic",
        items: [
          { slug: "learning-path", title: "数据库学习路线", description: "从建模和 SQL 开始，逐步掌握索引、事务、并发、缓存、复制、备份和源码排障。" },
        ],
      },
      {
        title: "关系模型与 SQL",
        level: "basic",
        items: [
          { slug: "relational-model-and-sql", title: "关系模型与 SQL 基础", description: "理解表、主键、外键、NULL、数据类型、增删改和规范化，建立数据库的正确性边界。" },
          { slug: "sql-query-and-joins", title: "查询、连接与子查询", description: "掌握连接、EXISTS、子查询、CTE、分页和 NULL 语义，避免重复行和深分页问题。" },
          { slug: "aggregation-window-and-cte", title: "聚合、窗口函数与 CTE", description: "按分组粒度编写报表、排名、累计和 Top-N 查询，理解窗口排序和递归边界。" },
          { slug: "schema-design-and-constraints", title: "表设计与约束", description: "用主键、外键、唯一、检查和状态建模表达业务不变量，设计可演进的表结构。" },
        ],
      },
      {
        title: "数据库工程",
        level: "advanced",
        items: [
          { slug: "indexes-and-query-plans", title: "索引与查询计划", description: "设计联合、覆盖和部分索引，阅读 EXPLAIN，定位基数估算、排序、扫描和连接问题。" },
          { slug: "transactions-and-isolation", title: "事务与隔离级别", description: "划分事务边界，理解隔离级别、提交回滚、保存点、重试和读写一致性。" },
          { slug: "locks-mvcc-and-concurrency", title: "锁、MVCC 与并发", description: "分析锁范围、版本可见性、死锁、乐观并发、库存更新和锁等待排障。" },
          { slug: "postgresql", title: "PostgreSQL 核心能力", description: "掌握 PostgreSQL 的扩展类型、索引、角色、MVCC、WAL、复制和统计视图。" },
          { slug: "mysql", title: "MySQL 与 InnoDB", description: "理解 InnoDB 聚簇索引、隔离和间隙锁、字符集、执行计划、复制和在线变更。" },
          { slug: "redis-data-structures", title: "Redis 数据结构与持久化", description: "选择 String、Hash、Set、Sorted Set、Stream，理解 TTL、Lua、锁、RDB、AOF 和高可用。" },
          { slug: "caching-and-consistency", title: "缓存模式与一致性", description: "设计 Cache-Aside、热点保护、负缓存、失效竞态、陈旧窗口和缓存观测。" },
          { slug: "partitioning-and-sharding", title: "分区、分片与数据迁移", description: "比较分区和分片，选择分片键，处理跨片查询、热点、扩容和在线迁移。" },
          { slug: "replication-and-ha", title: "复制、高可用与故障切换", description: "理解物理和逻辑复制、同步异步、读副本、选主、RPO/RTO 和切换演练。" },
          { slug: "backup-restore-and-migration", title: "备份、恢复与 Schema 迁移", description: "设计逻辑与物理备份、时间点恢复、大表迁移、兼容发布和恢复验收。" },
          { slug: "security-and-permissions", title: "数据库安全与权限", description: "建立角色、最小权限、租户隔离、SQL 注入防护、加密、审计和数据保护。" },
          { slug: "performance-and-observability", title: "数据库性能与可观测性", description: "从连接池、慢查询、锁、I/O、复制和空间指标定位线上性能问题。" },
        ],
      },
      {
        title: "源码解析",
        kind: "source",
        level: "advanced",
        items: [
          { slug: "source-query-execution", title: "查询解析、优化与执行源码", description: "追踪 SQL 解析、重写、基数估算、计划节点和执行器的数据流。" },
          { slug: "source-mvcc-and-wal", title: "MVCC、WAL 与崩溃恢复源码", description: "从版本可见性、事务状态、日志序列号和检查点理解一致性与恢复。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-sql", title: "SQL、索引与事务面试题", description: "覆盖连接、NULL、窗口函数、索引顺序、分页、隔离级别和死锁。" },
          { slug: "interview-production", title: "数据库生产与架构面试题", description: "覆盖缓存一致性、读副本、迁移、备份、恢复、容量和线上慢查询。" },
        ],
      },
    ],
  },
  {
    slug: "backend-engineering",
    title: "后端工程",
    description: "从 HTTP API、认证授权和数据访问，到消息、分布式、弹性、可观测性与生产部署。",
    category: "backend",
    badge: "BE",
    color: "bg-blue-700 text-white",
    sections: [
      {
        title: "学习路线",
        level: "basic",
        items: [
          { slug: "learning-path", title: "后端工程学习路线", description: "围绕一次请求的生命周期学习协议、数据、安全、分布式、观测和发布，用项目验证每个阶段。" },
        ],
      },
      {
        title: "服务基础",
        level: "basic",
        items: [
          { slug: "http-api-and-protocols", title: "HTTP、API 与协议", description: "掌握方法、状态码、错误契约、分页、缓存、版本、超时和请求大小边界。" },
          { slug: "routing-validation-errors", title: "路由、校验与错误处理", description: "拆分请求层和业务层，设计输入校验、中间件顺序、错误分类和契约测试。" },
          { slug: "authentication-authorization", title: "认证、授权与会话", description: "区分身份和权限，覆盖 token、Cookie、RBAC/ABAC、对象级授权、CSRF、MFA 和审计。" },
          { slug: "configuration-and-secrets", title: "配置、密钥与环境", description: "管理配置分层、启动校验、密钥轮换、动态配置、多租户和变更验证。" },
        ],
      },
      {
        title: "分布式与生产实践",
        level: "advanced",
        items: [
          { slug: "data-access-and-transactions", title: "数据访问与事务边界", description: "设计连接池、查询映射、事务、读写分离、错误重试和在线迁移边界。" },
          { slug: "caching", title: "后端缓存模式与一致性", description: "掌握 Cache-Aside、热点、雪崩、失效竞态、键设计、TTL 和缓存观测。" },
          { slug: "messaging-events", title: "消息队列与事件驱动", description: "理解队列、事件日志、投递语义、顺序、重试、死信、发件箱和消息契约。" },
          { slug: "idempotency-retries", title: "幂等、重试与去重", description: "为 API、任务和消息设计幂等键、状态记录、未知结果处理和重试预算。" },
          { slug: "resilience-rate-limit", title: "弹性、限流与降级", description: "组合超时、限流、熔断、舱壁、重试和降级，设计可演练的故障路径。" },
          { slug: "distributed-systems", title: "分布式系统基础", description: "理解网络故障、时间、一致性、复制、分布式事务、服务发现和容量边界。" },
          { slug: "microservices-and-boundaries", title: "微服务边界与演进", description: "按业务能力和数据所有权拆分服务，处理同步异步、版本、迁移和团队职责。" },
          { slug: "background-jobs", title: "后台任务与 Worker", description: "设计任务状态、租约、worker、取消、重试、死信、进度和资源隔离。" },
          { slug: "realtime-and-streaming", title: "实时通信与流式接口", description: "比较轮询、SSE、WebSocket 和流式 HTTP，处理连接、背压、重连和多实例扩展。" },
          { slug: "file-object-storage", title: "文件上传与对象存储", description: "设计预签名上传、下载、校验、扫描、元数据状态、生命周期和权限。" },
          { slug: "observability", title: "后端可观测性与故障排查", description: "用日志、指标、Trace、健康检查和事件时间线定位服务、依赖和发布问题。" },
          { slug: "performance-and-capacity", title: "性能、容量与背压", description: "拆分延迟、建立容量模型、控制队列与连接池，并用压测验证长尾和故障余量。" },
          { slug: "testing-contracts", title: "后端测试与契约", description: "组织单元、集成、契约、端到端和故障测试，建立可重复的 CI 质量门禁。" },
          { slug: "deployment-runtime", title: "部署、进程与运行时", description: "覆盖无状态服务、容器、资源、健康检查、滚动灰度、优雅退出和回滚。" },
          { slug: "security-hardening", title: "后端安全与运行时加固", description: "防护注入、SSRF、越权、依赖供应链、密钥泄露和安全事件。" },
        ],
      },
      {
        title: "源码与架构",
        kind: "source",
        level: "advanced",
        items: [
          { slug: "source-request-pipeline", title: "请求管线与中间件源码", description: "从连接和协议解析追到路由、中间件、取消、背压和响应写回。" },
          { slug: "source-queue-scheduler", title: "任务队列与调度器源码", description: "追踪提交、排队、worker、租约、确认、重试、死信和优雅关闭。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-backend", title: "后端基础与服务治理面试题", description: "覆盖 API、认证、超时、幂等、缓存、消息和一致性。" },
          { slug: "interview-system-design", title: "后端系统设计面试题", description: "围绕订单、信息流、通知、上传和容量规划完成数据与故障设计。" },
        ],
      },
    ],
  },
  {
    slug: "python",
    title: "Python",
    description: "从语法、对象模型和标准库，到异步、并发、类型、打包、性能与生产服务。",
    category: "language",
    badge: "Py",
    color: "bg-yellow-300 text-blue-800",
    sections: [
      {
        title: "学习路线",
        level: "basic",
        items: [
          { slug: "learning-path", title: "Python 学习路线", description: "按工具、语法、对象模型、并发、工程化和源码顺序学习，使用一个可测试、可发布的小项目贯穿全程。" },
        ],
      },
      {
        title: "语言基础",
        level: "basic",
        items: [
          { slug: "installation-and-toolchain", title: "安装、解释器与工具链", description: "核对 Python 解释器、创建虚拟环境、运行脚本和模块，理解 pip、pyproject.toml 与可复现环境。" },
          { slug: "syntax-and-control-flow", title: "语法、控制流与模式匹配", description: "掌握缩进、表达式、条件、循环、解包、作用域和 match 结构模式。" },
          { slug: "data-model-and-builtins", title: "对象、类型与内置值", description: "理解身份、相等、可变性、哈希、复制、None、数值边界和函数参数传递。" },
          { slug: "collections-and-comprehensions", title: "集合、推导式与排序", description: "选择列表、元组、字典、集合、deque、堆和二分结构，用推导式与惰性表达式处理数据。" },
          { slug: "functions-and-scopes", title: "函数、作用域与闭包", description: "掌握参数、返回值、解包、高阶函数、闭包、缓存和可调用对象的设计边界。" },
          { slug: "modules-packages-and-imports", title: "模块、包与导入系统", description: "理解包布局、绝对与相对导入、搜索路径、缓存、循环导入和模块入口。" },
          { slug: "classes-and-dataclasses", title: "类、属性与 Dataclass", description: "用类、组合、继承、属性和 dataclass 表达状态、行为和不变量。" },
          { slug: "exceptions-and-context-managers", title: "异常、资源与上下文管理器", description: "设计异常层级、异常链、资源清理、同步与异步上下文管理器。" },
          { slug: "iterators-generators", title: "迭代器、生成器与流式处理", description: "理解 Iterable、Iterator、yield、itertools、异步迭代和数据管道的背压边界。" },
          { slug: "standard-library-io-json", title: "标准库、文件、JSON 与 SQLite", description: "使用 pathlib、日志、命令行、日期、JSON、文件 API 和 sqlite3 解决常见工程需求。" },
          { slug: "typing-and-pattern-matching", title: "类型标注与模式缩窄", description: "使用联合类型、TypedDict、Literal、静态检查和 match 表达数据边界与状态。" },
        ],
      },
      {
        title: "进阶与工程实践",
        level: "advanced",
        items: [
          { slug: "object-model-and-data-model", title: "对象模型与数据模型协议", description: "从特殊方法、属性访问、描述器、MRO、相等与哈希理解 Python 语法背后的对象协议。" },
          { slug: "decorators-descriptors-metaclasses", title: "装饰器、描述器与元类", description: "掌握函数装饰、属性拦截、类创建和自动注册的机制与适用边界。" },
          { slug: "typing-generics-and-protocols", title: "泛型、Protocol 与静态类型", description: "使用类型变量、泛型、结构化子类型、协变逆变和类型检查器设计可复用接口。" },
          { slug: "asyncio", title: "asyncio 与异步编程", description: "从协程、Task、TaskGroup 到超时、取消、队列、背压和阻塞代码隔离。" },
          { slug: "concurrency-threads-processes", title: "并发：线程、进程与任务", description: "按 I/O 与 CPU 选择线程、进程或异步模型，处理共享状态、池、序列化和优雅退出。" },
          { slug: "testing-and-quality", title: "测试、类型检查与代码质量", description: "组织单元、集成和端到端测试，建立格式化、lint、类型、覆盖率与 CI 质量门禁。" },
          { slug: "packaging-and-publishing", title: "打包、依赖与发布", description: "用 pyproject.toml、wheel、源码包、锁定依赖和 CLI 入口构建可复现发布流程。" },
          { slug: "performance-and-memory", title: "性能分析与内存管理", description: "使用复杂度分析、benchmark、profile、tracemalloc 和 GC 知识定位 CPU 与内存瓶颈。" },
          { slug: "web-services-and-api", title: "Web 服务、API 与生产部署", description: "设计请求边界、认证授权、超时重试、连接池、可观测性、优雅退出和 ASGI/WSGI 部署。" },
          { slug: "sqlite-and-databases", title: "数据库访问、事务与迁移", description: "掌握参数化查询、事务、连接池、ORM 边界、在线迁移、重试和数据库观测。" },
          { slug: "security-and-production", title: "安全边界与生产加固", description: "覆盖不可信输入、路径与命令、SSRF、密钥、依赖供应链、进程权限和运行时响应。" },
          { slug: "ffi-extensions", title: "C API、FFI 与原生扩展", description: "理解 ctypes、cffi、缓冲区所有权、GIL、ABI、扩展构建和跨平台发布。" },
        ],
      },
      {
        title: "源码解析",
        kind: "source",
        level: "advanced",
        items: [
          { slug: "source-parser-bytecode", title: "Python 解析、编译与字节码", description: "从 token、AST、符号表到 code object 和解释器循环，建立 CPython 执行管线。" },
          { slug: "source-import", title: "Python 导入系统源码", description: "追踪 finder、loader、module spec、sys.modules、包路径和循环导入的执行过程。" },
          { slug: "source-memory-gc", title: "引用计数、内存分配与垃圾回收", description: "理解引用计数、循环 GC、内存分配器、弱引用、资源释放和 RSS 排查。" },
          { slug: "source-asyncio", title: "asyncio 事件循环与任务源码", description: "从 Runner、事件循环、Task、Future、取消和 selector 追踪异步调度状态。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-language", title: "Python 语言基础面试题", description: "覆盖对象、可变性、默认参数、生成器、异常链、导入缓存和 GIL。" },
          { slug: "interview-object-model", title: "Python 对象模型面试题", description: "覆盖 dataclass、MRO、super、描述器、装饰器、哈希与复制语义。" },
          { slug: "interview-concurrency", title: "Python 并发与 asyncio 面试题", description: "覆盖事件循环、任务生命周期、取消、线程安全、进程池和背压。" },
          { slug: "interview-engineering", title: "Python 工程化与生产面试题", description: "覆盖虚拟环境、wheel、依赖升级、profile、安全边界和线上排障。" },
        ],
      },
    ],
  },
  // ---------- DevOps / 工具 ----------
  {
    slug: "devops",
    title: "DevOps",
    description: "从代码提交到生产运行，串起交付、反馈和团队协作。",
    category: "devops",
    badge: "Ops",
    color: "bg-teal-700 text-white",
    sections: [
      {
        title: "交付入门",
        level: "basic",
        items: [
          { slug: "learning-path", title: "DevOps 学习路线", description: "从 Linux 和 Git 开始，按构建、部署、观测和回滚的顺序学习整套交付流程。" },
          { slug: "delivery-lifecycle", title: "交付生命周期、环境与职责", description: "理解 DevOps、SRE 和平台工程，设计环境、配置、制品和发布证据。" },
        ],
      },
      {
        title: "度量与实战",
        level: "advanced",
        items: [
          { slug: "delivery-metrics", title: "DORA 交付指标与改进", description: "从提交和部署记录计算交付速度与变更不稳定性，定位等待时间和改进机会。" },
          { slug: "platform-engineering", title: "平台工程、自助交付与服务目录", description: "设计内部开发者平台、服务所有权、项目模板和渐进迁移。" },
          { slug: "project-lab", title: "本地实战：构建、发布、验证与回滚", description: "用 Node.js 和 Docker 练习一次完整交付，从测试与镜像到故障注入和版本恢复。" },
        ],
      },
    ],
  },
  {
    slug: "git",
    title: "Git",
    description: "版本、分支、合并、协作和恢复。",
    category: "devops",
    badge: "Git",
    color: "bg-orange-600 text-white",
    sections: [
      {
        title: "学习路线",
        level: "basic",
        items: [
          { slug: "learning-path", title: "Git 学习路线", description: "用一次从开发到发布的协作流程，串起对象模型、分支、合并、提交审查和恢复。" },
          { slug: "core-commands", title: "Git 核心命令与工作区", description: "理解工作区、暂存区、提交和远程引用，掌握日常查看、提交、撤销和同步。" },
          { slug: "remotes-and-tracking", title: "Git 远程仓库、上游与引用", description: "从克隆到推送，掌握 origin、远程跟踪引用、非快进拒绝和 fork 同步。" },
        ],
      },
      {
        title: "协作与生产实践",
        level: "advanced",
        items: [
          { slug: "branching-and-collaboration", title: "分支策略、合并与代码审查", description: "比较 merge、rebase、cherry-pick 和 squash，设计可回滚的协作与发布流程。" },
          { slug: "release-and-recovery", title: "版本发布、回退与历史恢复", description: "用 tag、reflog、reset、revert 和 bisect 处理发布、误删、回退和线上回溯。" },
          { slug: "worktree-hooks-and-large-repos", title: "Git Worktree、Hooks 与大仓库", description: "并行检出多个分支、组织检查门禁，理解 LFS、部分克隆、稀疏检出和子模块。" },
        ],
      },
      {
        title: "源码与架构",
        kind: "source",
        items: [
          { slug: "internals-and-storage", title: "Git 对象模型与存储源码", description: "从 blob、tree、commit、tag 到 index、packfile 和引用，解释 Git 如何保存历史。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-git", title: "Git 高频面试题", description: "覆盖对象模型、分支、冲突、rebase、reset、revert、reflog、钩子和协作规范。" },
        ],
      },
    ],
  },
  {
    slug: "docker",
    title: "Docker",
    description: "镜像、容器、网络、存储和生产交付。",
    category: "devops",
    badge: "Dk",
    color: "bg-sky-600 text-white",
    sections: [
      {
        title: "学习路线",
        level: "basic",
        items: [
          { slug: "learning-path", title: "Docker 学习路线", description: "从镜像和容器开始，逐步掌握 Dockerfile、网络、卷、Compose、镜像仓库和生产边界。" },
          { slug: "images-and-containers", title: "镜像、容器与 Dockerfile", description: "理解分层文件系统、容器生命周期、ENTRYPOINT、CMD、环境变量和多阶段构建。" },
          { slug: "cli-and-debugging", title: "Docker 命令与容器排障", description: "用本地 HTTP 容器练习 run、inspect、logs、exec、端口映射和退出状态排查。" },
        ],
      },
      {
        title: "生产实践",
        level: "advanced",
        items: [
          { slug: "networking-and-storage", title: "容器网络、存储与 Compose", description: "掌握 bridge、端口映射、DNS、卷、bind mount、Compose 依赖和数据持久化。" },
          { slug: "production-and-security", title: "生产部署与容器安全", description: "处理镜像瘦身、非 root、资源限制、健康检查、日志、扫描、密钥和回滚。" },
          { slug: "buildkit-and-registry", title: "BuildKit、多架构镜像与镜像仓库", description: "理解 buildx、分层缓存、跨架构构建、镜像索引、仓库权限和按 digest 发布。" },
        ],
      },
      {
        title: "源码与架构",
        kind: "source",
        items: [
          { slug: "source-runtime", title: "Docker 运行时与镜像构建源码", description: "追踪 CLI、Docker Engine、containerd、snapshotter、OCI 镜像和 Linux namespace 的边界。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-docker", title: "Docker 高频面试题", description: "覆盖镜像分层、容器隔离、网络、卷、构建缓存、Compose、资源限制和安全。" },
        ],
      },
    ],
  },
  {
    slug: "linux",
    title: "Linux",
    description: "命令行、Shell、进程、网络、权限和服务器运维。",
    category: "devops",
    badge: "$_",
    color: "bg-neutral-800 text-amber-300",
    sections: [
      {
        title: "学习路线",
        level: "basic",
        items: [
          { slug: "learning-path", title: "Linux 学习路线", description: "从文件和命令行开始，建立进程、网络、权限、服务、日志和故障排查的服务器心智模型。" },
          { slug: "shell-files-permissions", title: "Shell、文件系统与权限", description: "掌握管道、重定向、通配符、文本处理、inode、挂载、用户、组和 ACL。" },
          { slug: "command-line-toolbox", title: "Linux 常用命令与文本处理", description: "按文件、文本、磁盘、软件包和归档速查命令，练习安全处理路径和日志。" },
        ],
      },
      {
        title: "运维与排障",
        level: "advanced",
        items: [
          { slug: "processes-and-networking", title: "进程、线程、网络与系统调用", description: "理解进程状态、信号、Socket、端口、DNS、路由和 ss、strace 等排障工具。" },
          { slug: "production-administration", title: "systemd、日志与性能排查", description: "用 systemd 管理服务，用 journalctl 查日志，用 CPU、内存、磁盘和网络指标定位瓶颈。" },
          { slug: "storage-memory-and-cgroups", title: "Linux 磁盘、内存与 cgroup", description: "区分磁盘空间、inode、页缓存、Swap 和容器内存限制，定位资源瓶颈。" },
        ],
      },
      {
        title: "源码与架构",
        kind: "source",
        items: [
          { slug: "source-kernel", title: "Linux 内核启动与调度源码", description: "从启动、用户态、系统调用、进程调度、虚拟内存、VFS 到网络栈建立阅读路径。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-linux", title: "Linux 高频面试题", description: "覆盖进程线程、僵尸进程、信号、文件描述符、权限、TCP、磁盘和线上排障。" },
        ],
      },
    ],
  },
  {
    slug: "kubernetes",
    title: "Kubernetes",
    description: "容器编排、调度、服务发现、存储和集群运维。",
    category: "devops",
    badge: "K8s",
    color: "bg-indigo-600 text-white",
    sections: [
      {
        title: "学习路线",
        level: "basic",
        items: [
          { slug: "learning-path", title: "Kubernetes 学习路线", description: "从 Pod 和 Deployment 开始，经过 Service、Ingress、ConfigMap、存储和调度，最后进入发布与故障处理。" },
          { slug: "core-objects", title: "Pod、Deployment 与核心对象", description: "理解 Pod 生命周期、ReplicaSet、Deployment、Label、Selector、Namespace、ConfigMap 和 Secret。" },
        ],
      },
      {
        title: "集群生产实践",
        level: "advanced",
        items: [
          { slug: "networking-and-storage", title: "Service、Ingress、网络与存储", description: "掌握 Service、DNS、Ingress、NetworkPolicy、PV/PVC、StorageClass 和 StatefulSet。" },
          { slug: "gateway-and-network-policy", title: "Gateway API、CNI 与网络策略", description: "从入口路由到 Pod 网络分段，理解 Gateway、HTTPRoute、Service 和 NetworkPolicy。" },
          { slug: "access-and-workload-security", title: "Kubernetes RBAC、配置与工作负载身份", description: "通过 Role、ServiceAccount、Secret 和 Pod Security 控制 API 访问与容器权限。" },
          { slug: "helm-and-kustomize", title: "Helm、Kustomize 与环境配置", description: "比较 Chart 模板与资源补丁，练习渲染、覆盖、验证和版本回滚。" },
          { slug: "scheduling-and-autoscaling", title: "Kubernetes 调度、HPA 与节点弹性", description: "理解请求量、调度约束、拓扑分布、指标滞后和多级弹性。" },
          { slug: "production-operations", title: "调度、发布、扩缩容与故障排查", description: "覆盖 requests/limits、探针、HPA、滚动发布、Pod 驱逐、节点故障、升级和回滚。" },
          { slug: "troubleshooting-and-upgrades", title: "Kubernetes 排障、升级与备份", description: "按调度、容器、Service 和存储定位故障，规划节点升级和控制面恢复。" },
        ],
      },
      {
        title: "源码与架构",
        kind: "source",
        items: [
          { slug: "source-control-plane", title: "Kubernetes 控制面源码", description: "从 API Server、etcd、Controller、Scheduler 到 kubelet，追踪声明式状态如何变成容器进程。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-kubernetes", title: "Kubernetes 高频面试题", description: "覆盖 Pod、调度、控制器、Service、Ingress、存储、探针、资源与集群排障。" },
        ],
      },
    ],
  },
  {
    slug: "cicd",
    title: "CI/CD",
    description: "持续集成、制品、部署策略和流水线治理。",
    category: "devops",
    badge: "CI",
    color: "bg-violet-600 text-white",
    sections: [
      {
        title: "学习路线",
        level: "basic",
        items: [
          { slug: "learning-path", title: "CI/CD 学习路线", description: "用一次提交到生产的流水线理解触发、检查、构建、制品、部署、验收和回滚。" },
          { slug: "pipeline-fundamentals", title: "流水线基础与制品管理", description: "设计阶段依赖、并行任务、缓存、不可变制品、环境变量、权限和失败重试。" },
          { slug: "github-actions", title: "GitHub Actions 工作流实战", description: "用事件、job、Runner、制品和环境权限搭建一条 Node.js 持续集成流水线。" },
          { slug: "gitlab-ci-and-jenkins", title: "GitLab CI 与 Jenkins 流水线", description: "对照 .gitlab-ci.yml 和 Jenkinsfile，理解 Runner、Agent、并行、制品和凭证边界。" },
        ],
      },
      {
        title: "发布与治理",
        level: "advanced",
        items: [
          { slug: "deployment-strategies", title: "蓝绿、滚动、灰度与回滚", description: "比较发布策略、数据库变更、流量切换、自动验收、人工审核和回滚边界。" },
          { slug: "database-migrations", title: "数据库迁移与应用版本兼容", description: "用扩展、回填、切换、清理四步设计在线迁移，处理锁、失败重试和回滚。" },
          { slug: "gitops", title: "GitOps、Argo CD 与 Flux", description: "通过声明式配置、自动拉取和持续调谐发布应用，处理漂移、配置审查和回退。" },
          { slug: "pipeline-security", title: "CI/CD 安全与供应链", description: "处理最小权限、OIDC、密钥、依赖锁定、构建隔离、签名、SBOM 和审计证据。" },
        ],
      },
      {
        title: "源码与架构",
        kind: "source",
        items: [
          { slug: "source-runner-artifacts", title: "Runner、缓存与制品系统架构", description: "解释 Runner 执行模型、任务隔离、缓存键、制品上传、日志流和状态回传。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-cicd", title: "CI/CD 高频面试题", description: "覆盖流水线设计、缓存、制品、环境隔离、发布策略、回滚、密钥和供应链安全。" },
        ],
      },
    ],
  },
  {
    slug: "cloud",
    title: "云平台",
    description: "计算、网络、存储、身份、可靠性和成本治理。",
    category: "devops",
    badge: "云",
    color: "bg-cyan-700 text-white",
    sections: [
      {
        title: "学习路线",
        level: "basic",
        items: [
          { slug: "learning-path", title: "云平台学习路线", description: "从区域、可用区、虚拟网络开始，掌握计算、存储、数据库、负载均衡和身份权限。" },
          { slug: "architecture-and-networking", title: "云架构与网络基础", description: "理解 VPC、子网、路由表、安全组、负载均衡、私网访问、DNS 和跨区域连接。" },
          { slug: "compute-storage-and-database", title: "云计算、存储与数据库选型", description: "比较虚拟机、容器、函数与托管服务，按数据访问模式选择存储和数据库。" },
          { slug: "provider-map", title: "AWS、Azure、Google Cloud 和阿里云服务对照", description: "按计算、容器、存储、身份和运维能力查找常见云服务，识别跨云差异。" },
        ],
      },
      {
        title: "可靠性与治理",
        level: "advanced",
        items: [
          { slug: "security-cost-reliability", title: "云安全、成本与可靠性", description: "覆盖 IAM 最小权限、密钥、备份、灾备、弹性、配额、成本标签和容量预算。" },
          { slug: "managed-services-and-migration", title: "托管服务与迁移设计", description: "选择托管数据库、消息、对象存储和 Serverless，规划数据迁移、双写、切换和回退。" },
        ],
      },
      {
        title: "源码与架构",
        kind: "source",
        items: [
          { slug: "source-cloud-control-plane", title: "云控制面与资源编排架构", description: "理解控制面和数据面、资源最终一致性、声明式 API、异步任务、配额和审计事件。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-cloud", title: "云平台高频面试题", description: "覆盖 VPC、负载均衡、对象存储、IAM、弹性、灾备、成本和云上故障排查。" },
        ],
      },
    ],
  },
  {
    slug: "terraform",
    title: "Terraform",
    description: "基础设施即代码、状态、模块和协作。",
    category: "devops",
    badge: "TF",
    color: "bg-purple-700 text-white",
    sections: [
      {
        title: "学习路线",
        level: "basic",
        items: [
          { slug: "learning-path", title: "Terraform 学习路线", description: "从资源声明和 plan 开始，理解 provider、state、变量、输出、模块和远程协作。" },
          { slug: "hcl-and-state", title: "HCL、资源图与 State", description: "掌握资源、数据源、变量、locals、输出、依赖图、state 地址和敏感值。" },
          { slug: "first-project", title: "Terraform 本地入门实战", description: "用内置资源练习 init、plan、apply、状态检查和替换，无需云账号。" },
        ],
      },
      {
        title: "工程实践",
        level: "advanced",
        items: [
          { slug: "modules-and-workspaces", title: "模块、环境与团队协作", description: "设计可复用模块、环境目录、远程 State、锁、审批、漂移检测和导入策略。" },
          { slug: "plan-apply-recovery", title: "Plan、Apply、漂移与恢复", description: "处理变更预览、部分失败、资源替换、生命周期、import、state mv 和灾难恢复。" },
          { slug: "iac-tools-and-governance", title: "IaC 工具选型与生产治理", description: "比较 Terraform、OpenTofu、Pulumi、云平台模板和 Ansible，设计权限、审查与漂移检查。" },
        ],
      },
      {
        title: "源码与架构",
        kind: "source",
        items: [
          { slug: "source-provider-engine", title: "Terraform Provider 与执行引擎", description: "追踪配置加载、图构建、provider RPC、plan/apply、state 刷新和并发依赖。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-terraform", title: "Terraform 高频面试题", description: "覆盖 State、plan、模块、变量、依赖图、漂移、import、锁和安全边界。" },
        ],
      },
    ],
  },
  {
    slug: "ansible",
    title: "Ansible",
    description: "配置管理、批量执行、模板和发布自动化。",
    category: "devops",
    badge: "An",
    color: "bg-red-600 text-white",
    sections: [
      {
        title: "学习路线",
        level: "basic",
        items: [
          { slug: "learning-path", title: "Ansible 学习路线", description: "从 inventory 和 ad-hoc 命令开始，掌握 playbook、task、变量、模板、handler 和 role。" },
          { slug: "inventory-and-playbook", title: "Inventory、Playbook 与任务", description: "理解主机分组、连接方式、任务顺序、模块参数、条件、循环和失败处理。" },
          { slug: "local-playbook-lab", title: "Ansible 本地幂等练习", description: "用本地连接、文件模块和模板练习执行范围、预览差异、验证与重复执行。" },
        ],
      },
      {
        title: "生产自动化",
        level: "advanced",
        items: [
          { slug: "roles-templates-secrets", title: "Role、模板、变量与密钥", description: "设计可复用 Role，用 Jinja2 生成配置，用 Vault 管理密钥并控制变量优先级。" },
          { slug: "idempotence-and-execution", title: "幂等性、并发与发布执行", description: "处理 changed 状态、handler、serial、rolling update、check mode、回滚和审计。" },
        ],
      },
      {
        title: "源码与架构",
        kind: "source",
        items: [
          { slug: "source-engine", title: "Ansible 执行引擎源码", description: "从 inventory、playbook 解析、task queue、策略插件、模块传输到回调输出理解执行模型。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-ansible", title: "Ansible 高频面试题", description: "覆盖 inventory、模块、幂等、变量优先级、Role、Vault、并发和发布回滚。" },
        ],
      },
    ],
  },
  {
    slug: "nginx",
    title: "Nginx",
    description: "反向代理、静态资源、负载均衡、TLS 和高并发。",
    category: "devops",
    badge: "N",
    color: "bg-emerald-700 text-white",
    sections: [
      {
        title: "学习路线",
        level: "basic",
        items: [
          { slug: "learning-path", title: "Nginx 学习路线", description: "从请求转发和静态文件开始，掌握 server、location、upstream、日志、缓存和 TLS。" },
          { slug: "reverse-proxy", title: "反向代理与静态资源", description: "理解 location 匹配、proxy_pass、请求头、超时、静态文件、压缩和 SPA 回退。" },
        ],
      },
      {
        title: "生产配置",
        level: "advanced",
        items: [
          { slug: "caching-tls-load-balance", title: "缓存、TLS 与负载均衡", description: "配置缓存控制、连接复用、健康检查、权重、会话保持、证书、HTTP/2 和安全头。" },
          { slug: "operations-and-troubleshooting", title: "日志、限流与故障排查", description: "用 access/error log、stub_status、指标和抓包定位 4xx、5xx、超时和连接耗尽。" },
          { slug: "spa-and-api-deployment", title: "Nginx 部署 SPA 与 API 实战", description: "在一份配置里部署静态文件和 API，验证回退路由、静态缓存和上游错误。" },
        ],
      },
      {
        title: "源码与架构",
        kind: "source",
        items: [
          { slug: "source-event-loop", title: "Nginx 事件循环与请求处理源码", description: "追踪 master/worker、epoll、连接状态机、配置解析、upstream 和响应过滤器。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-nginx", title: "Nginx 高频面试题", description: "覆盖反向代理、location、负载均衡、缓存、TLS、限流、事件模型和排障。" },
        ],
      },
    ],
  },
  {
    slug: "ops-observability",
    title: "运维可观测性",
    description: "用指标、日志和链路定位服务故障，运维 Prometheus、Grafana 和 OpenTelemetry。",
    category: "devops",
    badge: "Obs",
    color: "bg-sky-700 text-white",
    sections: [
      {
        title: "信号与指标",
        level: "basic",
        items: [
          { slug: "signals-and-architecture", title: "运维可观测性入门", description: "按指标、日志、链路和事件选择证据，构建服务、基础设施与集群观测路径。" },
          { slug: "prometheus-and-promql", title: "Prometheus 指标、PromQL 与告警", description: "掌握抓取、指标类型、速率、分位数、规则和 Alertmanager 的分工。" },
        ],
      },
      {
        title: "日志与追踪",
        level: "advanced",
        items: [
          { slug: "grafana-and-logging", title: "Grafana、Loki 与集中日志", description: "用看板、日志标签和 trace ID 定位发布回归，理解 Loki 与 Elastic 的查询取舍。" },
          { slug: "opentelemetry", title: "OpenTelemetry 与分布式链路追踪", description: "理解 Trace Context、Span、采样、OTLP 和 Collector 的采集、处理、导出配置。" },
        ],
      },
      {
        title: "源码与架构",
        kind: "source",
        items: [
          { slug: "source-prometheus", title: "Prometheus 抓取、TSDB 与规则源码", description: "从抓取循环和标签重写追到 WAL、时间序列存储、PromQL 和告警规则。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-ops-observability", title: "运维可观测性高频面试题", description: "用服务故障场景复习指标基数、直方图、采样、结构化日志和告警链路。" },
        ],
      },
    ],
  },
  {
    slug: "sre",
    title: "SRE",
    description: "可靠性工程、SLO、事故响应、容量和风险控制。",
    category: "devops",
    badge: "SRE",
    color: "bg-amber-600 text-white",
    sections: [
      {
        title: "学习路线",
        level: "basic",
        items: [
          { slug: "learning-path", title: "SRE 学习路线", description: "从服务目标和用户体验开始，建立 SLI、SLO、错误预算、监控、值班和事故复盘体系。" },
          { slug: "sli-slo-error-budget", title: "SLI、SLO 与错误预算", description: "选择可测量的指标，计算窗口、目标和预算，用预算约束发布速度与可靠性投入。" },
        ],
      },
      {
        title: "可靠性实践",
        level: "advanced",
        items: [
          { slug: "incident-response", title: "事故响应、复盘与变更管理", description: "定义告警分级、指挥角色、沟通节奏、缓解优先级、时间线、复盘和行动项。" },
          { slug: "capacity-and-resilience", title: "容量规划、弹性与故障演练", description: "用负载模型、排队、扩缩容、限流、降级、备份、灾备和混沌演练降低风险。" },
          { slug: "backup-and-disaster-recovery", title: "备份、灾备与恢复演练", description: "用 RPO、RTO、恢复点校验和分区演练验证数据与服务的可恢复性。" },
        ],
      },
      {
        title: "源码与架构",
        kind: "source",
        items: [
          { slug: "source-reliability-control", title: "监控、告警与可靠性控制环源码", description: "把指标采集、规则评估、告警去重、通知路由和自动修复看成一个反馈控制系统。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-sre", title: "SRE 高频面试题", description: "覆盖 SLI/SLO、错误预算、告警治理、事故响应、容量、降级、灾备和可靠性设计。" },
        ],
      },
    ],
  },
  {
    slug: "devsecops",
    title: "DevSecOps",
    description: "把安全控制放进开发、构建、发布和运行流程。",
    category: "devops",
    badge: "Sec",
    color: "bg-rose-700 text-white",
    sections: [
      {
        title: "学习路线",
        level: "basic",
        items: [
          { slug: "learning-path", title: "DevSecOps 学习路线", description: "从威胁建模开始，把依赖、代码、镜像、密钥、制品、权限和运行时安全串进交付链路。" },
          { slug: "supply-chain-and-secrets", title: "供应链、密钥与身份安全", description: "掌握锁文件、SBOM、签名、密钥注入、OIDC、最小权限和凭证轮换。" },
        ],
      },
      {
        title: "运行时治理",
        level: "advanced",
        items: [
          { slug: "runtime-hardening", title: "容器、主机与运行时加固", description: "处理非 root、只读文件系统、网络策略、系统调用、镜像扫描、WAF 和运行时检测。" },
          { slug: "compliance-and-response", title: "合规、审计与安全响应", description: "建立控制项、证据链、漏洞分级、补丁窗口、事件响应、取证和恢复流程。" },
          { slug: "artifact-verification", title: "SBOM、SLSA 与制品验证", description: "区分清单、来源证明与签名，依据镜像 digest、构建身份和策略做部署验收。" },
        ],
      },
      {
        title: "源码与架构",
        kind: "source",
        items: [
          { slug: "source-security-pipeline", title: "安全扫描与制品信任链架构", description: "追踪 SAST、SCA、容器扫描、签名验证、策略门禁和运行时身份如何串成信任链。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-devsecops", title: "DevSecOps 高频面试题", description: "覆盖威胁建模、供应链、密钥、SAST/SCA、容器加固、策略门禁、审计和响应。" },
        ],
      },
    ],
  },
  // ---------- AI ----------
  {
    slug: "prompt",
    title: "提示词",
    description: "提示词和上下文的写法。",
    category: "ai",
    badge: "Pr",
    color: "bg-violet-500 text-white",
    sections: [],
  },
  {
    slug: "agent",
    title: "Agent",
    description: "Agent、工具调用和工作流。",
    category: "ai",
    badge: "Ag",
    color: "bg-fuchsia-500 text-white",
    sections: [],
  },
  {
    slug: "ai-engineering",
    title: "AI 应用开发",
    description: "从大模型 API、结构化输出和工具调用，到 RAG、Agent、评测、安全、成本与部署。",
    category: "ai",
    badge: "AI",
    color: "bg-fuchsia-700 text-white",
    sections: [
      {
        title: "学习路线",
        level: "basic",
        items: [
          { slug: "learning-path", title: "AI 应用开发学习路线", description: "从模型调用和上下文开始，逐步掌握结构化输出、RAG、Agent、评测、安全和生产交付。" },
        ],
      },
      {
        title: "模型与应用基础",
        level: "basic",
        items: [
          { slug: "llm-foundations", title: "大语言模型基础", description: "理解 token、上下文、采样、模型能力、失败类型、指令层级和模型选择。" },
          { slug: "model-api", title: "模型 API 与请求生命周期", description: "设计请求封装、错误分类、超时重试、流式响应、版本路由和用量观测。" },
          { slug: "prompting-context", title: "提示词与上下文工程", description: "用任务契约、示例、分隔、上下文预算和拒答策略构建稳定提示词。" },
          { slug: "structured-output", title: "结构化输出与 Schema", description: "用 Schema、解析、业务校验和版本演进让模型输出可被程序安全消费。" },
        ],
      },
      {
        title: "检索、Agent 与生产实践",
        level: "advanced",
        items: [
          { slug: "tool-calling", title: "工具调用与函数执行", description: "设计工具 schema、执行循环、权限、确认、沙箱、审计、错误和预算。" },
          { slug: "embeddings-vector-search", title: "Embedding 与向量检索", description: "理解向量生成、相似度、ANN 索引、元数据过滤、混合检索和召回评测。" },
          { slug: "rag", title: "RAG 检索增强生成", description: "构建清洗、召回、重排、上下文、引用、拒答和删除一致性的完整管线。" },
          { slug: "chunking-and-retrieval", title: "文档分块、查询改写与重排", description: "按结构分块，处理表格和代码，设计查询改写、候选召回和排序数据集。" },
          { slug: "memory-and-conversation", title: "对话历史与长期记忆", description: "区分上下文、历史、偏好、事实和任务状态，设计可更新、可删除的记忆系统。" },
          { slug: "agents-workflows", title: "Agent、工作流与状态机", description: "用有限步数、权限、状态、审批、重试和人工接管构建可控 Agent。" },
          { slug: "evals-regression", title: "评测、回归与质量门禁", description: "建立黄金集、指标、程序判定、人工校准、线上反馈和版本回归流程。" },
          { slug: "prompt-injection-safety", title: "提示词注入与 AI 安全", description: "建立信任边界、工具防线、沙箱、输出策略、红队数据集和事件响应。" },
          { slug: "privacy-and-data-security", title: "隐私、数据治理与供应商安全", description: "覆盖数据分类、最小化、多租户、删除、加密、留存和模型供应商评估。" },
          { slug: "cost-latency-capacity", title: "成本、延迟与容量", description: "拆分 token、检索、工具和重试成本，设计路由、缓存、限流、配额和压测。" },
          { slug: "streaming-multimodal", title: "流式输出与多模态应用", description: "设计流式协议、断线恢复、图像音频文档输入、资源预算和媒体安全。" },
          { slug: "fine-tuning-and-model-selection", title: "模型选择、微调与自托管", description: "比较模型能力、数据、质量成本曲线、微调边界、自托管和版本回滚。" },
          { slug: "deployment-serving", title: "AI 应用部署与模型服务", description: "设计模型网关、同步异步、资源隔离、灰度发布、回退、恢复和审计。" },
          { slug: "observability", title: "AI 可观测性与质量监控", description: "关联模型、检索、工具、成本、延迟、用户反馈、引用和安全事件。" },
        ],
      },
      {
        title: "源码与推理",
        kind: "source",
        level: "advanced",
        items: [
          { slug: "source-tokenization-inference", title: "Tokenization、Prefill 与推理源码地图", description: "从 token、张量、注意力、KV cache、采样到流式输出理解推理执行链。" },
        ],
      },
      {
        title: "面试题",
        kind: "interview",
        items: [
          { slug: "interview-ai", title: "AI 应用基础面试题", description: "覆盖幻觉、RAG、Agent、工具安全、评测、成本和流式协议。" },
          { slug: "interview-rag-agent", title: "RAG、Agent 与 AI 系统设计面试题", description: "围绕企业问答、成本、安全、流式和可删除记忆完成系统设计。" },
        ],
      },
    ],
  },
];

export function docKey(tech: Tech, section: DocSection, doc: DocMeta) {
  return `${section.sourceTech ?? tech.slug}/${doc.slug}`;
}

export const allDocs: DocEntry[] = techs.flatMap((tech) =>
  tech.sections.flatMap((section) =>
    section.items.map((doc): DocEntry => {
      const key = docKey(tech, section, doc);
      return {
        ...doc,
        key,
        href: `/docs/${key}`,
        tech,
        section,
        level: section.level,
        kind: section.kind ?? "lesson",
      };
    })
  )
);

const byKey = new Map(allDocs.map((doc) => [doc.key, doc]));

export function getDoc(key: string) {
  return byKey.get(key);
}

export function getTech(slug: string) {
  return techs.find((tech) => tech.slug === slug);
}

export function getCategory(id: CategoryId) {
  return categories.find((category) => category.id === id);
}

export function countDocs(tech: Tech) {
  return tech.sections.reduce((total, section) => total + section.items.length, 0);
}

export const publishedTechs = techs.filter((tech) => countDocs(tech) > 0);

export function getTechsByCategory() {
  return categories
    .map((category) => ({
      category,
      techs: publishedTechs.filter((tech) => tech.category === category.id),
    }))
    .filter((group) => group.techs.length > 0);
}

/** 专题按类型聚合，正文按难度排列，文章本身可以同时有难度和类型。 */
export function getLevelGroups(tech: Tech) {
  const groups = new Map<NavGroup | undefined, DocSection[]>();
  for (const section of tech.sections) {
    if (!section.items.length) continue;
    const group = section.kind ?? section.level;
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group)!.push(section);
  }
  return Array.from(groups, ([level, sections]) => ({ level, sections }));
}

export function getAdjacentDocs(doc: DocEntry) {
  const list = allDocs.filter((item) => item.tech === doc.tech && item.kind === doc.kind);
  const index = list.findIndex((item) => item.key === doc.key);
  return { prev: list[index - 1], next: list[index + 1] };
}

export function techForPath(pathname: string | null) {
  const [, base, tech, slug] = pathname?.split("/") ?? [];
  if (base !== "docs") return;
  return slug ? getDoc(`${tech}/${slug}`)?.tech : getTech(tech);
}
