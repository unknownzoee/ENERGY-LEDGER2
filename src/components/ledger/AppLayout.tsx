
import React, { useState, type ReactNode } from "react";
import {
  Link,
  useRouter,
  useRouterState,
} from "@tanstack/react-router";
import {
  Database,
  LayoutDashboard,
  ScanSearch,
  Home,
  Zap,
  User,
  Bot,
  ShieldCheck,
  LogOut,
  Users,
} from "lucide-react";

import { useAuth } from "@/lib/auth/AuthProvider";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import { DemoNotice } from "./common";

type Role = "admin" | "user" | "verifikator";

type NavItem = {
  to:
    | "/admin"
    | "/admin/records"
    | "/admin/customers"
    | "/user"
    | "/verify"
    | "/verifikator"
    | "/"
    | "/ai";
  label: string;
  icon: typeof Home;
};

// Menu khusus Admin
const ADMIN_NAV: NavItem[] = [
  {
    to: "/admin",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    to: "/admin/customers",
    label: "Data Pelanggan",
    icon: Users,
  },
  {
    to: "/admin/records",
    label: "Data Konsumsi",
    icon: Database,
  },
  {
    to: "/verify",
    label: "Pemeriksaan Data",
    icon: ScanSearch,
  },
  {
    to: "/ai",
    label: "Energy AI Assistant",
    icon: Bot,
  },
];

// Menu khusus Pelanggan
const USER_NAV: NavItem[] = [
  {
    to: "/user",
    label: "Dashboard Saya",
    icon: User,
  },
  {
    to: "/verify",
    label: "Verifikasi Data",
    icon: ScanSearch,
  },
  {
    to: "/ai",
    label: "Energy AI Assistant",
    icon: Bot,
  },
];

// Menu khusus Verifikator
const VERIFIKATOR_NAV: NavItem[] = [
  {
    to: "/verifikator",
    label: "Dashboard Verifikator",
    icon: LayoutDashboard,
  },
  {
    to: "/verify",
    label: "Pemeriksaan Data",
    icon: ShieldCheck,
  },
];

const ROLE_LABEL: Record<Role, string> = {
  admin: "Admin",
  user: "Pelanggan",
  verifikator: "Verifikator",
};

function AppSidebar({
  role,
  onLogout,
  loggingOut,
}: {
  role: Role;
  onLogout: () => void;
  loggingOut: boolean;
}) {
  const path = useRouterState({
    select: (state) => state.location.pathname,
  });

  const nav =
    role === "admin"
      ? ADMIN_NAV
      : role === "verifikator"
        ? VERIFIKATOR_NAV
        : USER_NAV;

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-3">
        <Link
          to="/"
          className="flex items-center gap-2 font-semibold"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Zap className="h-4 w-4" />
          </span>

          <span className="truncate group-data-[collapsible=icon]:hidden">
            Energy Ledger
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            {ROLE_LABEL[role]}
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {nav.map((item) => (
                <SidebarMenuItem key={item.to}>
                  <SidebarMenuButton
                    asChild
                    isActive={
                      path === item.to ||
                      (item.to !== "/" &&
                        path.startsWith(`${item.to}/`))
                    }
                    tooltip={item.label}
                  >
                    <Link to={item.to}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>
            Navigasi
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  tooltip="Beranda"
                >
                  <Link to="/">
                    <Home />
                    <span>Beranda</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={onLogout}
              tooltip="Logout"
              disabled={loggingOut}
            >
              <LogOut />
              <span>
                {loggingOut ? "Keluar..." : "Logout"}
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        <p className="mt-2 text-xs text-sidebar-foreground/60 group-data-[collapsible=icon]:hidden">
          Mode {ROLE_LABEL[role]}
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}

export function AppLayout({
  role,
  children,
}: {
  role: Role;
  children: ReactNode;
}) {
  const { signOut } = useAuth();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    try {
      setLoggingOut(true);

      await signOut();

      await router.navigate({
        to: "/login",
        replace: true,
      });
    } catch (error) {
      console.error("Gagal logout:", error);
      alert("Logout gagal. Silakan coba lagi.");
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <SidebarProvider>
      <AppSidebar
        role={role}
        onLogout={handleLogout}
        loggingOut={loggingOut}
      />

      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b bg-background/90 px-4 backdrop-blur">
          <SidebarTrigger />

          <span className="text-sm text-muted-foreground">
            {role === "admin"
              ? "Panel Admin"
              : role === "verifikator"
                ? "Panel Verifikator"
                : "Dashboard Pelanggan"}
          </span>
        </header>

        <main className="mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6">
          <DemoNotice />
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
