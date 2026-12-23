import type { Metadata } from "next";

import { FrontendInterviewHub } from "@/components/interview/frontend-interview-hub";

export const metadata: Metadata = {
  title: "前端八股文",
  description: "按知识点、面试题、场景题、手写题和算法组织的前端面试复习入口。",
};

export default function FrontendInterviewPage() {
  return <FrontendInterviewHub />;
}
