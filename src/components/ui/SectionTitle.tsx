export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return <div className="mb-8"><h2 className="font-serif text-3xl text-gold">{title}</h2>{subtitle && <p className="mt-2 text-silver/80">{subtitle}</p>}</div>;
}
