import { WalletConnect } from "./WalletConnect";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const LINKS = [
  { to: "/verify", label: "Verifikasi" },
  { to: "/user", label: "Dashboard Pelanggan" },
  { to: "/admin", label: "Admin" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 border-b border-navy-foreground/10 bg-navy text-navy-foreground">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground"><Zap className="h-4 w-4" /></span>
          Energy Ledger
        </Link>
        <nav className="hidden items-center gap-6 text-sm md:flex">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="text-navy-muted transition-colors hover:text-navy-foreground" activeProps={{ className: "text-navy-foreground" }}>{l.label}</Link>
          ))}
          
          <WalletConnect />

          <Button asChild size="sm"><Link to="/verify">Cek Data</Link></Button>
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-navy-foreground/10 px-4 py-3 md:hidden">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="rounded-md px-2 py-2 text-navy-muted hover:text-navy-foreground">{l.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
