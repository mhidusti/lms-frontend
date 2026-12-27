export default function EmptyState({ title, description }: { title: string; description?: string }) {
  return <section className="rounded-lg border border-border-subtle bg-card-white p-10 text-center">
    <h2 className="font-title text-title-lg text-navy">{title}</h2>
    {description && <p className="mt-2 font-body text-body-md text-light-on-surface-variant">{description}</p>}
  </section>;
}
