import Link from "next/link";
import { Phone } from "lucide-react";
import { business } from "@/lib/business";
import { telLink } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface PhoneButtonProps {
  variant?: "default" | "outline" | "phone";
  size?: "default" | "sm" | "lg";
  className?: string;
  showIcon?: boolean;
}

export function PhoneButton({
  variant = "phone",
  size = "default",
  className,
  showIcon = true,
}: PhoneButtonProps) {
  return (
    <Button variant={variant} size={size} className={className} asChild>
      <a href={telLink(business.phoneRaw)}>
        {showIcon && <Phone className="h-4 w-4" />}
        {business.phone}
      </a>
    </Button>
  );
}

export function PhoneLink({ className }: { className?: string }) {
  return (
    <a
      href={telLink(business.phoneRaw)}
      className={className}
    >
      {business.phone}
    </a>
  );
}

export function EstimateLink({
  children,
  className,
  estimate,
}: {
  children: React.ReactNode;
  className?: string;
  estimate?: { low: number; high: number; service?: string };
}) {
  const params = new URLSearchParams();
  if (estimate) {
    params.set("low", String(estimate.low));
    params.set("high", String(estimate.high));
    if (estimate.service) params.set("service", estimate.service);
  }
  const href = `/estimate${params.toString() ? `?${params.toString()}` : ""}`;

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
