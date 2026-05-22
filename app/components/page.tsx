import { getAllComponents } from '@/lib/contentful'
import Link from 'next/link'
import Sidebar from '@/app/ui/Sidebar'

export default async function ComponentsPage() {
  const components = await getAllComponents() as any[]

  return (
    <div className="flex min-h-screen bg-neutral-950 text-white">
      <Sidebar />
      <main className="flex-1 px-16 py-20">
        <p className="text-xs uppercase tracking-widest text-amber-500 mb-4">Folio UI</p>
        <h1 className="text-5xl font-serif font-bold mb-4">Components</h1>
        <p className="text-neutral-400 text-lg mb-16 max-w-xl">
          A collection of refined, production-ready UI components. Built with React and Tailwind.
        </p>
        <div className="grid grid-cols-3 gap-4">
          {components.map((c: any) => (
            <Link
              key={c.name}
              href={`/components/${c.name.toLowerCase()}`}
              className="border border-neutral-800 p-6 hover:border-amber-500 transition group"
            >
              <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">{c.category}</p>
              <h2 className="text-lg font-medium mb-2 group-hover:text-amber-500 transition">{c.name}</h2>
              <p className="text-sm text-neutral-400">{c.description}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}