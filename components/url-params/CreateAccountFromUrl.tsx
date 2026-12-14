"use client";

import { useSearchParams } from "next/navigation";

import { CreateAccountForm } from "@/components/create-account";

const SCREENS = ["account", "verify", "workspace", "checkout", "success"] as const;

type ScreenParam = (typeof SCREENS)[number];

function parseScreen(value: string | null): ScreenParam {
  return SCREENS.includes(value as ScreenParam)
    ? (value as ScreenParam)
    : "account";
}

export default function CreateAccountFromUrl() {
  const step = useSearchParams().get("step");
  return <CreateAccountForm initialScreen={parseScreen(step)} />;
}
