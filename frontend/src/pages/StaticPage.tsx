export function StaticPage({ title }: { title: string }) {
  return (
    <main className="mx-auto max-w-4xl px-5 py-20">
      <h1 className="text-5xl font-black text-slate-950">{title}</h1>
      <p className="mt-5 leading-8 text-slate-600">
        GrowthPilot AI is a production-oriented SaaS platform for small businesses, combining AI websites, marketing content, CRM, support automation, analytics, invoicing, and subscriptions.
      </p>
    </main>
  );
}
