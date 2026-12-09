"use client";

import { useSearchParams } from "next/navigation";

import { BookDemoForm } from "@/components/book-demo";
import type { DemoStep } from "@/components/book-demo/types";

function parseStep(value: string | null): DemoStep {
  return value === "2" ? 2 : value === "3" ? 3 : 1;
}

export default function BookDemoFromUrl() {
  const step = useSearchParams().get("step");
  return <BookDemoForm initialStep={parseStep(step)} />;
}
