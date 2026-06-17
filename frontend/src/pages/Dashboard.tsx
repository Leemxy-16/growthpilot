import { BarChart3, Bot, FileText, Globe2, ReceiptText, Users } from "lucide-react";
import { Button } from "../components/Button";

const widgets = ["Revenue $128k", "Leads 1,284", "Website Traffic 62k", "Conversion Rate 12.8%", "AI Usage 78%", "Recent Activity 34"];
type Action = [string, typeof Globe2];
const actions: Action[] = [["Create Website", Globe2], ["Generate Content", FileText], ["Generate Ad", BarChart3], ["Create Invoice", ReceiptText], ["Ask AI", Bot]];

export function Dashboard() {
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {widgets.map((widget) => (
          <article key={widget} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-slate-500">{widget.split(" ").slice(0, -1).join(" ")}</p>
            <strong className="mt-2 block text-3xl font-black text-slate-950">{widget.split(" ").at(-1)}</strong>
          </article>
        ))}
      </div>
      <section className="mt-6 rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-black">Quick Actions</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {actions.map(([label, Icon]) => (
            <Button key={label} variant="secondary" className="justify-start gap-2">
              <Icon className="h-4 w-4" /> {label}
            </Button>
          ))}
        </div>
      </section>
      <section className="mt-6 rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="flex items-center gap-2 text-xl font-black"><Users className="h-5 w-5 text-brand-600" /> Recent Activity</h2>
        <div className="mt-4 grid gap-3 text-sm text-slate-600">
          <p>AI assistant qualified 18 new leads from website chat.</p>
          <p>Invoice GP-1042 was paid through Stripe.</p>
          <p>Home page variant B improved conversion by 9%.</p>
        </div>
      </section>
    </div>
  );
}
