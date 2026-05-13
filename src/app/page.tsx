export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center p-8">
      <h1 className="text-5xl font-bold tracking-tight mb-4">
        Sports Betting<span className="text-emerald-400"> Prototype</span>
      </h1>
      <p className="text-zinc-400 text-lg mb-8 max-w-lg text-center">
        Parlay optimization · odds aggregation · signal generation.
        Next.js + Supabase + Vercel.
      </p>
      <div className="flex gap-4">
        <a
          href="/api/odds"
          className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 rounded-lg font-medium transition-colors"
        >
          Live Odds API →
        </a>
        <a
          href="https://github.com/danteteder/sports-betting-prototype"
          className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg font-medium transition-colors"
          target="_blank"
        >
          GitHub ↗
        </a>
      </div>
    </main>
  )
}
