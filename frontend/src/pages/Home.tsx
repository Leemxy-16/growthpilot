import { ArrowRight, BarChart3, Bot, FileText, Globe2, MessageSquareText, ReceiptText, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";

type Feature = [string, typeof Globe2, string];

const features: Feature[] = [
  ["AI Website Builder", Globe2, "Generate responsive websites with SEO-ready pages for every small business niche."],
  ["AI Content Studio", FileText, "Create social posts, ads, emails, blogs, calendars, and landing page copy."],
  ["AI Chat Assistant", Bot, "Train support bots on FAQs and knowledge base articles across web and messaging channels."],
  ["Lead Management", Users, "Score, segment, and move leads from first contact to closed revenue."],
  ["Analytics", BarChart3, "Monitor traffic, conversion, retention, lead sources, revenue, and AI usage."],
  ["Quotation Generator", ReceiptText, "Send quotations, invoices, receipts, payment links, and tax-ready PDFs."]
];

const steps = ["Create Account", "Setup Business", "Generate Assets", "Grow Revenue"];

export function Home() {
  return (
    <main>
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(109,93,252,0.55),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(236,72,153,0.30),transparent_30%)]" />
        <div className="relative mx-auto grid min-h-[calc(100vh-74px)] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-brand-100">AI-powered SaaS for small businesses</p>
            <h1 className="max-w-4xl text-5xl font-black leading-[0.95] md:text-7xl">Grow Your Business With AI</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-100">
              Create websites, marketing content, ads, and automate customer support in minutes.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/register">
                <Button className="w-full bg-white text-brand-700 hover:bg-brand-50 sm:w-auto">
                  Start Free Trial <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Button variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/15">
                Watch Demo
              </Button>
            </div>
          </div>
          <div className="rounded-lg border border-white/15 bg-white/10 p-4 shadow-soft backdrop-blur">
            <div className="rounded-lg bg-white p-5 text-slate-950">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-600">This month</p>
                  <h2 className="text-2xl font-black">Revenue growth</h2>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-700">+28%</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {["Leads 1,284", "AI replies 8.7k", "Invoices $42k", "Traffic 62k"].map((item) => (
                  <div key={item} className="rounded-lg border border-slate-200 bg-slate-50 p-4 font-bold">
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-5 flex h-44 items-end gap-2 rounded-lg bg-brand-50 p-4">
                {[45, 62, 38, 80, 72, 90, 76].map((height) => (
                  <span key={height} className="flex-1 rounded-t-md bg-gradient-to-t from-brand-600 to-fuchsia-400" style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-wider text-brand-600">Features</p>
          <h2 className="mt-3 text-4xl font-black text-slate-950 md:text-5xl">One workspace for every growth workflow.</h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map(([title, Icon, copy]) => (
            <article key={title} className="rounded-lg border border-brand-100 bg-white p-6 shadow-sm">
              <Icon className="h-8 w-8 text-brand-600" />
              <h3 className="mt-5 text-xl font-black">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[0.85fr_1fr] lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-brand-600">How it works</p>
            <h2 className="mt-3 text-4xl font-black text-slate-950 md:text-5xl">From setup to revenue in a few guided steps.</h2>
          </div>
          <div className="grid gap-3">
            {steps.map((step, index) => (
              <div key={step} className="grid grid-cols-[56px_1fr] items-center gap-4 rounded-lg border border-slate-200 p-5">
                <span className="font-black text-brand-600">0{index + 1}</span>
                <span className="text-lg font-bold text-slate-900">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-2">
          {["GrowthPilot cut our launch time by 70% and gave sales cleaner leads.", "The support AI handles common questions while our team focuses on real opportunities."].map((quote, index) => (
            <blockquote key={quote} className="rounded-lg border border-brand-100 bg-white p-7 text-xl font-semibold leading-8 shadow-sm">
              “{quote}”
              <cite className="mt-5 block text-sm font-bold not-italic text-slate-500">Customer {index + 1}, Small Business Owner</cite>
            </blockquote>
          ))}
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-4xl px-5 pb-20">
        <h2 className="text-4xl font-black text-slate-950">FAQ</h2>
        {["Can I connect my domain?", "Does it support invoices?", "Can my team use it?", "Is there Google login?"].map((question) => (
          <details key={question} className="mt-4 rounded-lg border border-brand-100 bg-white p-5">
            <summary className="cursor-pointer font-bold">{question}</summary>
            <p className="mt-3 text-slate-600">Yes. GrowthPilot AI is designed for production SaaS usage with secure accounts, teams, and scalable modules.</p>
          </details>
        ))}
      </section>

      <footer className="border-t border-brand-100 bg-white px-5 py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 text-sm text-slate-600">
          <strong className="text-slate-950">GrowthPilot AI</strong>
          <div className="flex gap-5">
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/privacy">Privacy</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
