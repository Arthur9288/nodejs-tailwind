export default function Contact() {
  const testimonials = [
    {
      name: "Elara Vance",
      role: "Curator, MoMA",
      quote: "Kenji's approach to light is not just architectural; it's spiritual. He builds silence."
    },
    {
      name: "Marcus Thorne",
      role: "CEO, NeoStructure",
      quote: "Working with Shinji was a masterclass in minimalism. Every line serves a purpose."
    },
    {
      name: "Hanae Mori",
      role: "Director, Urban Lab",
      quote: "The brutalist roots are there, but they are refined by a futuristic digital precision."
    }
  ];

  return (
    <div className="relative min-h-screen pt-40 pb-20 px-8 md:px-24 grid-bg flex flex-col">
      <div className="grid md:grid-cols-2 gap-24">
        {/* Contact Info */}
        <section>
          <h2 className="text-4xl font-black mb-12 tracking-tighter uppercase italic">
            Connect <span className="text-accent-cyan">With</span> Void
          </h2>
          <div className="space-y-8 font-light text-xl">
            <div>
              <p className="text-xs uppercase tracking-widest text-accent-pink mb-2">Studio</p>
              <p>Kurfürstendamm 213, Berlin</p>
              <p>Shibuya Crossing, Tokyo</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-accent-pink mb-2">Digital</p>
              <p className="hover:text-accent-cyan transition-colors cursor-pointer">hello@shinjikenji.arch</p>
              <p className="hover:text-accent-cyan transition-colors cursor-pointer">+49 30 555 8426</p>
            </div>
          </div>
          
          <div className="mt-24 space-y-4">
            <p className="text-xs uppercase tracking-widest text-neutral-400">Socials</p>
            <div className="flex gap-8 text-sm uppercase tracking-widest">
              <span className="hover:text-accent-pink cursor-pointer transition-colors">Instagram</span>
              <span className="hover:text-accent-pink cursor-pointer transition-colors">X</span>
              <span className="hover:text-accent-pink cursor-pointer transition-colors">ArchiDaily</span>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="space-y-16">
          <h2 className="text-4xl font-black mb-12 tracking-tighter uppercase italic border-b border-neutral-200 dark:border-neutral-800 pb-4">
            Voices
          </h2>
          {testimonials.map((t, i) => (
            <div key={i} className="relative pl-8 border-l border-accent-cyan/30">
              <p className="text-xl italic mb-4 font-light leading-relaxed">
                "{t.quote}"
              </p>
              <p className="font-bold text-xs uppercase tracking-widest">
                {t.name} <span className="text-neutral-400 ml-2">// {t.role}</span>
              </p>
            </div>
          ))}
        </section>
      </div>

      <footer className="mt-auto pt-24 text-[10px] uppercase tracking-[0.5em] text-neutral-500 flex justify-between">
        <p>© 2026 SHINJI KENJI STUDIO</p>
        <p>ALL RIGHTS RESERVED</p>
      </footer>
    </div>
  );
}
