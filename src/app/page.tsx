import StrokeText from '@/components/StrokeText';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-24 bg-slate-950 px-6 py-24">
      <section className="w-full max-w-5xl">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-slate-500">mount / wipe</p>
        <StrokeText
          text="Draw Attention"
          strokeColor="#A78BFA"
          fillColor="#F8FAFC"
          strokeWidth={1.4}
          drawDuration={1.6}
          fillDelay={0.2}
          stagger={0.05}
          ease="power2.out"
          trigger="mount"
          fillMode="wipe"
          fontSize={128}
          fontWeight={800}
          letterSpacing={-4}
          reverse={false}
        />
      </section>

      <section className="w-full max-w-5xl">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-slate-500">hover / fade</p>
        <StrokeText
          text="Hover Me"
          strokeColor="#38BDF8"
          fillColor="#E0F2FE"
          trigger="hover"
          fillMode="fade"
          fontSize={112}
        />
      </section>

      <section className="w-full max-w-5xl">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-slate-500">scroll / wipe</p>
        <StrokeText
          text="Scroll Reveal"
          strokeColor="#F472B6"
          fillColor="#FDF2F8"
          trigger="scroll"
          fillMode="wipe"
          fontSize={112}
        />
      </section>

      <section className="w-full max-w-5xl">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-slate-500">loop / none</p>
        <StrokeText
          text="Loop Stroke"
          strokeColor="#34D399"
          trigger="loop"
          fillMode="none"
          fontSize={112}
          reverse
        />
      </section>
    </main>
  );
}
