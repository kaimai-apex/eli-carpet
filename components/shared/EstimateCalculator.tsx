"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Calculator } from "lucide-react";
import { business } from "@/lib/business";
import {
  calculateEstimate,
  SERVICE_LABELS,
  ADDON_LABELS,
  type AddonKey,
  type EstimateResult,
} from "@/lib/pricing";
import type { OfferedService } from "@/lib/business";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

interface EstimateCalculatorProps {
  compact?: boolean;
}

export function EstimateCalculator({ compact = false }: EstimateCalculatorProps) {
  const [service, setService] = useState<OfferedService>("carpet");
  const [bedrooms, setBedrooms] = useState(3);
  const [addons, setAddons] = useState<AddonKey[]>([]);

  const estimate: EstimateResult = useMemo(
    () =>
      calculateEstimate({
        service,
        bedrooms,
        addons,
      }),
    [service, bedrooms, addons]
  );

  const toggleAddon = (addon: AddonKey) => {
    setAddons((prev) =>
      prev.includes(addon) ? prev.filter((a) => a !== addon) : [...prev, addon]
    );
  };

  const lockInHref = `/estimate?service=${service}&low=${estimate.low}&high=${estimate.high}`;

  return (
    <div
      className={`rounded-3xl bg-white border border-stone/50 shadow-lg ${
        compact ? "p-6" : "p-8 md:p-10"
      }`}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10">
          <Calculator className="h-6 w-6 text-accent" />
        </div>
        <div>
          <h2 className="font-heading text-xl md:text-2xl font-bold text-primary">
            Instant Estimate
          </h2>
          <p className="text-sm text-muted">Get a ballpark price in seconds</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <Label className="mb-2 block">Service type</Label>
          <Select
            value={service}
            onValueChange={(v) => setService(v as OfferedService)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {business.offeredServices.map((s) => (
                <SelectItem key={s} value={s}>
                  {SERVICE_LABELS[s]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <Label>Home size (bedrooms)</Label>
            <span className="text-sm font-semibold text-primary tabular-nums">
              {bedrooms >= 6 ? "6+" : bedrooms} {bedrooms === 1 ? "bedroom" : "bedrooms"}
            </span>
          </div>
          <Slider
            value={[bedrooms]}
            onValueChange={([v]) => setBedrooms(v)}
            min={1}
            max={6}
            step={1}
          />
        </div>

        <div>
          <Label className="mb-3 block">Add-ons</Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(Object.keys(ADDON_LABELS) as AddonKey[]).map((addon) => (
              <label
                key={addon}
                className="flex items-center gap-3 rounded-xl border border-stone/50 p-3 cursor-pointer hover:bg-cream/50 transition-colors"
              >
                <Checkbox
                  checked={addons.includes(addon)}
                  onCheckedChange={() => toggleAddon(addon)}
                />
                <span className="text-sm">{ADDON_LABELS[addon]}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-primary/5 p-6 text-center">
          <p className="text-sm text-muted mb-1">Your estimate</p>
          <p className="font-heading text-3xl md:text-4xl font-bold text-primary tabular-nums">
            ${estimate.low} – ${estimate.high}
          </p>
          <p className="text-xs text-muted mt-2">
            Final price confirmed in 60-second visit. No hidden fees.
          </p>
        </div>

        <Button size="lg" className="w-full" asChild>
          <Link href={lockInHref}>Lock this in</Link>
        </Button>
      </div>
    </div>
  );
}
