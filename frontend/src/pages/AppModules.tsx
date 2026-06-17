import { Button } from "../components/Button";

const modules: Record<string, { title: string; copy: string; items: string[] }> = {
  content: { title: "AI Content Studio", copy: "Generate social posts, emails, ads, product descriptions, landing copy, SEO articles, and calendars.", items: ["Tone Selection", "Brand Voice", "Multi-language Support", "Content Templates"] },
  website: { title: "AI Website Builder", copy: "Input business details and generate Home, About, Services, Pricing, Contact, and FAQ pages.", items: ["Drag and Drop Editor", "Mobile Responsive", "SEO Optimization", "Custom Domain", "Blog Support"] },
  leads: { title: "CRM / Lead Manager", copy: "Move leads through New, Contacted, Qualified, Negotiating, Won, and Lost stages.", items: ["Notes", "Follow-ups", "Tasks", "Lead Scoring"] },
  assistant: { title: "AI Customer Support", copy: "Train a website chatbot from FAQs and knowledge base content, then capture leads from conversations.", items: ["Website", "WhatsApp", "Facebook Messenger", "FAQ Training"] },
  analytics: { title: "Analytics", copy: "Track revenue, traffic, conversion rate, customer retention, and lead sources.", items: ["Daily Charts", "Weekly Charts", "Monthly Charts", "CSV", "Excel", "PDF"] },
  invoices: { title: "Invoice Generator", copy: "Generate quotations, invoices, receipts, taxes, payment links, and customer PDFs.", items: ["PDF Download", "Email Delivery", "Tax Support", "Payment Links"] },
  billing: { title: "Billing", copy: "Manage plans, subscriptions, Stripe, Paystack, team seats, invoices, and payment history.", items: ["Starter", "Business", "Pro", "Usage Limits"] },
  settings: { title: "Settings", copy: "Control organization profile, members, OAuth, 2FA, devices, sessions, and audit logs.", items: ["2FA", "Device Management", "Login History", "Session Management"] }
};

export function ModulePage({ type }: { type: keyof typeof modules }) {
  const module = modules[type];

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-brand-600">GrowthPilot module</p>
          <h2 className="mt-2 text-3xl font-black text-slate-950">{module.title}</h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">{module.copy}</p>
        </div>
        <Button>Create New</Button>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {module.items.map((item) => (
          <article key={item} className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <h3 className="font-black text-slate-900">{item}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">Production workflow placeholder ready for API-backed implementation.</p>
          </article>
        ))}
      </div>
    </section>
  );
}
