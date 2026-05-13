export function SummaryCards({
  metrics,
}: {
  metrics: Array<{ label: string; value: number }>;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <section
          key={metric.label}
          className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-panel)] p-5"
        >
          <p className="text-sm text-[var(--color-muted)]">{metric.label}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight">{metric.value}</p>
        </section>
      ))}
    </div>
  );
}
