import { NavLink, Outlet } from "react-router-dom";
import {
  BarChart3,
  Bot,
  CreditCard,
  FileText,
  LayoutDashboard,
  MonitorSmartphone,
  Receipt,
  Settings,
  Users
} from "lucide-react";
import { cn } from "../lib/cn";
import { Button } from "./Button";

type NavItem = [string, string, typeof LayoutDashboard];

const nav: NavItem[] = [
  ["Dashboard", "/app", LayoutDashboard],
  ["Content Studio", "/app/content", FileText],
  ["Website Builder", "/app/website-builder", MonitorSmartphone],
  ["Lead Manager", "/app/leads", Users],
  ["AI Assistant", "/app/assistant", Bot],
  ["Analytics", "/app/analytics", BarChart3],
  ["Invoices", "/app/invoices", Receipt],
  ["Billing", "/app/billing", CreditCard],
  ["Settings", "/app/settings", Settings]
];

export function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-100">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-white p-5 lg:block">
        <div className="mb-8 flex items-center gap-3 font-black text-brand-950">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-600 text-white">G</span>
          <span>GrowthPilot</span>
        </div>
        <nav className="grid gap-1">
          {nav.map(([label, href, Icon]) => (
            <NavLink
              key={label}
              to={href}
              end={href === "/app"}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-600",
                  isActive && "bg-brand-600 text-white"
                )
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 px-5 py-4 backdrop-blur lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-600">Business workspace</p>
              <h1 className="text-xl font-black text-slate-950">Acme Growth Command</h1>
            </div>
            <Button className="min-h-10 px-4">Ask AI</Button>
          </div>
        </header>
        <main className="p-5 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
