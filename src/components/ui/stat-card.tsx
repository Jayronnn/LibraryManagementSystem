import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface StatCardProps {
  label: string;
  value: string | number;
  linkLabel: string;
  href: string;
  icon: LucideIcon;
  iconColorClass?: string;
}

export function StatCard({
  label,
  value,
  linkLabel,
  href,
  icon: Icon,
  iconColorClass = "text-brand-navy",
}: StatCardProps) {
  return (
    <Card className="p-4 flex flex-col justify-between transition-shadow hover:shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-medium text-ink-secondary">{label}</span>
        <Icon className={cn("h-4 w-4 shrink-0", iconColorClass)} />
      </div>
      <div className="my-2.5 text-2xl font-bold tracking-tight text-brand-navy">
        {value}
      </div>
      <Link
        href={href}
        className="inline-flex items-center gap-1 text-xs font-semibold text-brand-navy hover:text-brand-crimson transition-colors"
      >
        <span>{linkLabel}</span>
        <ArrowRight className="h-3 w-3" />
      </Link>
    </Card>
  );
}
