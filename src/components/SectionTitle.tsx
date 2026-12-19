export function SectionTitle({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro: string }) {
  return (
    <div data-reveal className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-brand-600 uppercase">{eyebrow}</p>
      )}
      <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
      <span aria-hidden="true" className="mx-auto mt-4 block h-1 w-12 rounded-full bg-gradient-to-r from-brand-500 to-leaf-500" />
      <p className="mt-5 text-base leading-relaxed text-ink-500 sm:text-lg">{intro}</p>
    </div>
  );
}
