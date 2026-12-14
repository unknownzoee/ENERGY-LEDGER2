import { useState, type ReactNode } from "react";
import { Check, Copy, Inbox, Loader2, ShieldAlert, ShieldCheck, AlertTriangle, Info } from "lucide-react";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import type { IntegrityStatus } from "@/lib/ledger/types";

export function StatCard({ label, value, icon, hint, tone = "default" }: { label: string; value: ReactNode; icon: ReactNode; hint?: string | undefined; tone?: "default" | "success" | "danger" | "warning" }) {
  const tones = {
    default: "bg-secondary text-secondary-foreground",
    success: "bg-success-soft text-success",
    danger: "bg-destructive-soft text-destructive",
    warning: "bg-warning-soft text-warning",
  };
  return (
    <Card className="flex items-start gap-4 p-5">
      <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-lg", tones[tone])}>{icon}</div>
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-1 truncate text-2xl font-semibold tracking-tight">{value}</p>
        {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
      </div>
    </Card>
  );
}

export function VerificationBadge({ status }: { status: IntegrityStatus | "pending" | "notfound" }) {
  const map = {
    valid: { cls: "bg-success-soft text-success", icon: <ShieldCheck className="h-3.5 w-3.5" />, label: "Valid" },
    invalid: { cls: "bg-destructive-soft text-destructive", icon: <ShieldAlert className="h-3.5 w-3.5" />, label: "Tidak Valid" },
    notfound: { cls: "bg-muted text-muted-foreground", icon: <AlertTriangle className="h-3.5 w-3.5" />, label: "Tidak Ditemukan" },
    pending: { cls: "bg-muted text-muted-foreground", icon: <Loader2 className="h-3.5 w-3.5 animate-spin" />, label: "Memeriksa" },
  }[status];
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium", map.cls)}>
      {map.icon}
      {map.label}
    </span>
  );
}

export function CopyButton({ value, label = "Salin" }: { value: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-7 w-7 shrink-0"
          aria-label={label}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(value);
              setDone(true);
              toast.success("Disalin ke clipboard");
              setTimeout(() => setDone(false), 1500);
            } catch {
              toast.error("Gagal menyalin");
            }
          }}
        >
          {done ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

export function HashText({ value, className }: { value: string; className?: string }) {
  return (
    <div className="flex min-w-0 items-center gap-1">
      <code className={cn("block min-w-0 truncate font-mono text-xs text-muted-foreground", className)} title={value}>
        {value}
      </code>
      <CopyButton value={value} label="Salin hash" />
    </div>
  );
}

export function EmptyState({ title, description, icon }: { title: string; description?: string | undefined; icon?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-4 py-12 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">{icon ?? <Inbox className="h-5 w-5" />}</div>
      <p className="font-medium">{title}</p>
      {description && <p className="max-w-sm text-sm text-muted-foreground">{description}</p>}
    </div>
  );
}

export function LoadingState({ label = "Memuat data ledger…" }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-20 text-muted-foreground">
      <Loader2 className="h-5 w-5 animate-spin" /> {label}
    </div>
  );
}

export function DemoNotice({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-start gap-2 rounded-lg border border-warning/40 bg-warning-soft px-3 py-2 text-xs text-foreground", className)}>
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warning" />
      <span>Data demonstrasi. Blockchain di sini adalah simulasi lokal di browser, bukan jaringan blockchain publik.</span>
    </div>
  );
}

export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}
