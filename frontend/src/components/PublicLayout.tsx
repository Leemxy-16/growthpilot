import { Link, Outlet } from "react-router-dom";
import { Button } from "./Button";

const links = [
  ["Features", "/#features"],
  ["Pricing", "/pricing"],
  ["FAQ", "/#faq"],
  ["About", "/about"],
  ["Contact", "/contact"]
];

export function PublicLayout() {
  return (
    <div className="min-h-screen bg-[#f8f7ff]">
      <header className="sticky top-0 z-40 border-b border-brand-100/80 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <Link to="/" className="flex items-center gap-3 font-black text-brand-950">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-600 text-white">G</span>
            <span>GrowthPilot AI</span>
          </Link>
          <nav className="order-3 flex w-full gap-5 overflow-x-auto text-sm font-semibold text-slate-600 md:order-none md:w-auto">
            {links.map(([label, href]) => (
              <Link key={label} to={href}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-semibold text-slate-700">
              Login
            </Link>
            <Link to="/register">
              <Button className="min-h-10 px-4">Start Free Trial</Button>
            </Link>
          </div>
        </div>
      </header>
      <Outlet />
    </div>
  );
}
