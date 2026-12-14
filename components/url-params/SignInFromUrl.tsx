"use client";

import { useSearchParams } from "next/navigation";

import { SignInCard } from "@/components/sign-in";

const STEPS = ["email", "password", "otp", "done"] as const;

type StepParam = (typeof STEPS)[number];

function parseStep(value: string | null): StepParam {
  return STEPS.includes(value as StepParam) ? (value as StepParam) : "email";
}

export default function SignInFromUrl() {
  const step = useSearchParams().get("step");
  return <SignInCard initialStep={parseStep(step)} />;
}
