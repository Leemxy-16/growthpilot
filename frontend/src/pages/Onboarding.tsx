import { Button } from "../components/Button";

export function Onboarding() {
  const steps: Array<[string, string[]]> = [
    ["Business Information", ["Business Name", "Industry", "Location", "Website"]],
    ["Business Goals", ["More Sales", "More Leads", "Better Branding", "Better Customer Support"]],
    ["Brand Assets", ["Logo Upload", "Brand Colors", "Fonts"]]
  ];

  return (
    <main className="mx-auto max-w-5xl px-5 py-10">
      <h1 className="text-4xl font-black text-slate-950">Business onboarding</h1>
      <div className="mt-8 grid gap-5">
        {steps.map(([title, fields]) => (
          <section key={title} className="rounded-lg border border-brand-100 bg-white p-6">
            <h2 className="text-xl font-black">{title}</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {fields.map((field) => (
                <label key={field} className="grid gap-2 text-sm font-bold text-slate-700">
                  {field}
                  <input className="min-h-11 rounded-lg border border-slate-300 px-3" />
                </label>
              ))}
            </div>
          </section>
        ))}
      </div>
      <Button className="mt-6">Finish setup</Button>
    </main>
  );
}
