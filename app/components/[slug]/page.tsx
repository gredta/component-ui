import { getComponentByName } from '@/lib/contentful'
import Sidebar from '@/app/ui/Sidebar'
import ComponentPreview from '@/app/ui/ComponentPreview'
import { notFound } from 'next/navigation'

export default async function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const name = slug.charAt(0).toUpperCase() + slug.slice(1)
  const component = await getComponentByName(name) as any

  if (!component) return notFound()

  return (
    <div className="flex min-h-screen bg-neutral-950 text-white">
      <Sidebar />
      <main className="flex-1 px-16 py-20">
        <p className="text-xs uppercase tracking-widest text-neutral-500 mb-4">{component.category}</p>
        <div className="flex items-center gap-4 mb-4">
          <h1 className="text-5xl font-serif font-bold">{component.name}</h1>
          <span className="text-xs uppercase tracking-widest text-amber-500 border border-amber-500 px-2 py-1">
            {component.status}
          </span>
        </div>
        <p className="text-neutral-400 text-lg mb-16 max-w-xl">{component.description}</p>

        <div className="mb-12">
          <p className="text-xs uppercase tracking-widest text-neutral-500 mb-4">Preview</p>
          <ComponentPreview name={component.name} />
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-neutral-500 mb-4">Usage</p>
          <pre className="bg-neutral-900 border border-neutral-800 p-6 text-sm text-amber-400 overflow-x-auto font-mono">
            {component.codeSnippet}
          </pre>
        </div>
      </main>
    </div>
  )
}