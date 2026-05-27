"use client";

import { useSearchParams } from "next/navigation";
import { EstimateForm } from "@/components/shared/EstimateForm";

export function EstimateFormWrapper() {
  const searchParams = useSearchParams();
  const service = searchParams.get("service") || undefined;
  const estimateLow = searchParams.get("low")
    ? Number(searchParams.get("low"))
    : undefined;
  const estimateHigh = searchParams.get("high")
    ? Number(searchParams.get("high"))
    : undefined;

  return (
    <EstimateForm
      service={service}
      estimateLow={estimateLow}
      estimateHigh={estimateHigh}
    />
  );
}
