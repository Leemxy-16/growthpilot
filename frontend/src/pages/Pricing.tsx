import { Button } from "../components/Button";

const plans = [
  ["Starter", "$29", "Limited AI credits, one website, basic CRM, invoices"],
  ["Business", "$89", "Unlimited content, CRM, chatbot, payment links"],
  ["Pro", "$249", "Everything included, team members, advanced analytics"]
];

export function Pricing() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <h1 className="text-5xl font-black text-slate-950">Pricing</h1>
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {plans.map(([name, price, copy]) => (
          <article key={name} className="rounded-lg border border-brand-100 bg-white p-7 shadow-sm">
            <h2 className="text-2xl font-black">{name}</h2>
            <p className="mt-5 text-5xl font-black">{price}<span className="text-base text-slate-500">/mo</span></p>
            <p className="mt-5 min-h-16 leading-7 text-slate-600">{copy}</p>
            <Button className="mt-6 w-full">Choose {name}</Button>
          </article>
        ))}
      </div>
    </main>
  );
}
