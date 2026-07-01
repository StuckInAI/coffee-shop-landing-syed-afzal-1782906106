const features = [
  {
    icon: '🌱',
    title: 'Ethically Sourced Beans',
    description:
      'We partner directly with small farms, paying fair prices for beans grown with care and respect for the land.',
  },
  {
    icon: '🔥',
    title: 'Roasted In-House',
    description:
      'Every batch is roasted right here in small quantities, so the coffee in your cup is never more than a few days old.',
  },
  {
    icon: '🛋️',
    title: 'Cozy Atmosphere',
    description:
      'Warm light, soft music, and comfy corners. A place to work, read, or simply slow down over a good cup.',
  },
];

function Features() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-caramel">
          Why Hearth &amp; Bean
        </p>
        <h2 className="font-display text-3xl font-bold text-espresso sm:text-4xl">
          Coffee worth slowing down for
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="group rounded-2xl border border-cream-dark bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-cream text-3xl transition-colors group-hover:bg-caramel/20">
              {f.icon}
            </div>
            <h3 className="mb-3 font-display text-xl font-bold text-espresso">
              {f.title}
            </h3>
            <p className="text-sm leading-relaxed text-mocha">{f.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
