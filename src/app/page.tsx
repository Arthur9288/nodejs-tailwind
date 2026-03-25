export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-start justify-center p-8 md:p-24 grid-bg">
      <div className="max-w-4xl z-10">
        <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-none mb-12">
          THE <span className="text-accent-pink">SPACE</span><br />
          BETWEEN <span className="text-accent-cyan">VOID</span>.
        </h1>
        
        <div className="grid md:grid-cols-2 gap-12 mt-24">
          <div>
            <p className="text-lg md:text-2xl font-light leading-relaxed tracking-tight text-neutral-600 dark:text-neutral-400">
              Shinji Kenji is a multidisciplinary architect based in the intersection of 
              brutalist heritage and digital futurism. His work redefines the urban 
              landscape through silence, light, and mathematical precision.
            </p>
          </div>
          <div className="flex flex-col justify-end">
            <div className="h-[1px] w-full bg-neutral-200 dark:bg-neutral-800 mb-6" />
            <p className="text-xs uppercase tracking-[0.3em] font-bold">
              EST. 1984 / TOKYO / BERLIN
            </p>
          </div>
        </div>
      </div>
      
      {/* Decorative 80s architectural element */}
      <div className="absolute right-0 bottom-0 w-1/3 h-1/2 border-l border-t border-accent-pink/20 pointer-events-none hidden md:block">
        <div className="absolute top-4 left-4 w-full h-full border-l border-t border-accent-cyan/20" />
      </div>
    </div>
  );
}
