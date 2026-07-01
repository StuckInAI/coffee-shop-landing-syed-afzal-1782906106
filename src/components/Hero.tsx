function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-espresso-dark/80 via-espresso-dark/60 to-espresso-dark/85" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-caramel-light">
          Neighborhood Coffee Roasters
        </p>
        <h1 className="font-display text-4xl font-bold leading-tight text-cream sm:text-6xl md:text-7xl">
          Freshly Brewed,
          <br />
          Every Morning
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
          Small-batch beans, roasted in-house and poured with care. Pull up a
          chair, breathe it in, and stay a while.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#menu"
            className="w-full rounded-full bg-caramel px-8 py-3.5 text-center font-semibold text-espresso-dark shadow-lg transition-transform hover:scale-105 hover:bg-caramel-light sm:w-auto"
          >
            View Menu
          </a>
          <a
            href="#location"
            className="w-full rounded-full border-2 border-cream/70 px-8 py-3.5 text-center font-semibold text-cream transition-colors hover:bg-cream hover:text-espresso sm:w-auto"
          >
            Visit Us
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-cream/60">
        <span className="text-2xl">⌄</span>
      </div>
    </section>
  );
}

export default Hero;
