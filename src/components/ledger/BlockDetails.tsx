import { Link2, ShieldAlert, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { formatDateTime, formatKwh, formatPeriod } from "@/lib/ledger/store";
import { txHash } from "@/lib/ledger/hash";
import type { Block, BlockCheck } from "@/lib/ledger/types";
import { CopyButton, HashText } from "./common";

export function IntegrityStatusCard({ check }: { check?: BlockCheck | undefined }) {
  const ok = check ? check.hashOk && check.linkOk : undefined;
  return (
    <Card className={cn("p-5", ok === false ? "border-destructive/40 bg-destructive-soft" : ok ? "border-success/40 bg-success-soft" : "")}>
      <div className="flex items-start gap-3">
        {ok === false ? <ShieldAlert className="h-6 w-6 shrink-0 text-destructive" /> : <ShieldCheck className="h-6 w-6 shrink-0 text-success" />}
        <div className="space-y-1">
          <p className="font-semibold">{ok === undefined ? "Memeriksa integritas…" : ok ? "Integritas hash terjaga" : "Terdeteksi perubahan data"}</p>
          {check && (
            <ul className="space-y-0.5 text-sm text-muted-foreground">
              <li>Hash data cocok: <b className={check.hashOk ? "text-success" : "text-destructive"}>{check.hashOk ? "Ya" : "Tidak"}</b></li>
              <li>Tautan ke blok sebelumnya: <b className={check.linkOk ? "text-success" : "text-destructive"}>{check.linkOk ? "Utuh" : "Terputus"}</b></li>
            </ul>
          )}
          <p className="pt-1 text-xs text-muted-foreground">Hash yang cocok hanya menunjukkan data sama dengan yang dicatat, bukan membuktikan bahwa angka konsumsi berasal dari meter yang akurat.</p>
        </div>
      </div>
    </Card>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-b py-3 last:border-0 sm:grid-cols-[180px_1fr] sm:gap-4">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="min-w-0 text-sm">{children}</dd>
    </div>
  );
}

export function BlockDetails({ block, check, publicView = false }: { block: Block; check?: BlockCheck | undefined; publicView?: boolean }) {
  return (
    <Card className="p-5">
      <div className="mb-2 flex items-center gap-2 text-sm font-medium"><Link2 className="h-4 w-4 text-primary" /> Blok #{block.index}</div>
      <dl>
        <Row label="ID Catatan">{block.data.id}</Row>
        {!publicView && <Row label="ID Meter"><span className="font-mono">{block.data.meterId}</span></Row>}
        <Row label="Periode">{formatPeriod(block.data.period)}</Row>
        <Row label="Konsumsi energi">
          <span className="font-semibold">{formatKwh(block.data.kwh)}</span>
          {block.tamperedOriginalKwh !== undefined && !publicView && <span className="ml-2 text-xs text-destructive">(diubah dari {formatKwh(block.tamperedOriginalKwh)} — simulasi)</span>}
        </Row>
        <Row label="Timestamp">{formatDateTime(block.timestamp)}</Row>
        <Row label="Kode verifikasi"><span className="inline-flex items-center gap-1 font-mono">{block.data.verificationCode}<CopyButton value={block.data.verificationCode} label="Salin kode" /></span></Row>
        <Row label="Transaction hash"><HashText value={txHash(block)} /></Row>
        <Row label="Previous hash"><HashText value={block.previousHash} /></Row>
        {check && !check.hashOk && <Row label="Hash dihitung ulang"><HashText value={check.recomputedHash} className="text-destructive" /></Row>}
      </dl>
    </Card>
  );
}
