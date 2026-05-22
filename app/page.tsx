import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white flex flex-col">
      <nav className="px-16 py-8 flex items-center justify-between border-b border-neutral-900">
        <span className="text-xs uppercase tracking-widest text-amber-500">
          Folio UI
        </span>

        <Link
          href="/components"
          className="text-xs uppercase tracking-widest text-neutral-400 hover:text-white transition"
        >
          Components →
        </Link>
      </nav>

      <div className="flex-1 flex flex-col justify-center px-16 py-32 max-w-5xl">
        <p className="text-xs uppercase tracking-widest text-neutral-500 mb-8">
          A component library
        </p>

        <h1 className="font-serif text-7xl font-bold leading-tight mb-8">
          Refined components
          <br />
          for the modern web.
        </h1>

        <p className="text-neutral-400 text-xl max-w-lg mb-12">
          A curated collection of production-ready UI primitives. Sharp,
          editorial, and built with React and Tailwind.
        </p>

        <div className="flex gap-4">
          <Link
            href="/components"
            className="bg-amber-500 text-neutral-950 px-8 py-3 text-sm font-medium hover:bg-amber-400 transition"
          >
            Browse Components
          </Link>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-neutral-700 text-white px-8 py-3 text-sm font-medium hover:border-white transition"
          >
            View on GitHub
          </a>
        </div>
      </div>

      <footer className="px-16 py-8 border-t border-neutral-900 flex items-center justify-between">
        <span className="text-xs text-neutral-600">Folio UI</span>

        <span className="text-xs text-neutral-600">
          Built with Next.js + Contentful
        </span>
      </footer>
    </main>
  )
}