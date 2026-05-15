import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard, Users, ShoppingCart, BookOpen, FileText, CreditCard,
  Settings as SettingsIcon, LogOut,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";


const items = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/parties", label: "Parties", icon: Users },
  { to: "/orders", label: "Orders", icon: ShoppingCart },
  { to: "/ledger", label: "Ledger", icon: BookOpen },
  { to: "/invoices", label: "Invoices", icon: FileText },
  { to: "/payments", label: "Payments", icon: CreditCard },
  { to: "/settings", label: "Settings", icon: SettingsIcon },
] as const;

export function AppSidebar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <aside className="hidden w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground md:flex">
      <div className="px-5 py-6 border-b border-sidebar-border">
        <div className="flex items-baseline gap-2 leading-none">
          <span className="font-serif italic text-sm text-sidebar-foreground/80">Ans</span>
          <span className="font-serif tracking-[0.14em] text-2xl font-bold text-sidebar-foreground">
            CLIMAX
          </span>
        </div>
        <p className="mt-2 text-[0.6rem] uppercase tracking-[0.22em] text-sidebar-foreground/60">
          Home Appliance Experts
        </p>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {items.map((it) => {
          const active = path === it.to || path.startsWith(it.to + "/");
          const Icon = it.icon;
          return (
            <Link
              key={it.to}
              to={it.to}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                  : "text-sidebar-foreground/85 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {it.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-4">
        <div className="mb-3 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sidebar-accent text-sm font-semibold">
            {(user?.name ?? "A").slice(0, 1)}
          </div>
          <div className="leading-tight">
            <p className="text-sm font-medium">{user?.name ?? "Admin"}</p>
            <p className="text-xs text-sidebar-foreground/70">@{user?.username}</p>
          </div>
        </div>
        <button
          onClick={() => { logout(); navigate({ to: "/login" }); }}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-sidebar-border bg-sidebar-accent/40 px-3 py-2 text-sm font-medium hover:bg-sidebar-accent"
        >
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </div>
    </aside>
  );
}
