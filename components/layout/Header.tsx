"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { business } from "@/lib/business";
import { Button } from "@/components/ui/button";
import { PhoneButton } from "@/components/shared/PhoneButton";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-stone/50">
      <div className="container-main flex h-16 md:h-20 items-center justify-between">
        <Link href="/" className="font-heading font-bold text-xl text-primary">
          {business.displayName}
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-charcoal hover:text-accent transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <PhoneButton size="sm" />
          <Button size="sm" asChild>
            <Link href="/estimate">Get Estimate</Link>
          </Button>
        </div>

        <button
          className="lg:hidden p-2 text-primary"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-stone/50 bg-cream">
          <nav className="container-main py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-2 text-charcoal font-medium"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 flex flex-col gap-3">
              <PhoneButton className="w-full" />
              <Button asChild className="w-full">
                <Link href="/estimate" onClick={() => setOpen(false)}>
                  Get Estimate
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
