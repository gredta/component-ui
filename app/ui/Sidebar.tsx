'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const components = [
  { name: 'Button', slug: 'button' },
  { name: 'Badge', slug: 'badge' },
  { name: 'Input', slug: 'input' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-56 shrink-0 border-r border-neutral-800 min-h-screen px-6 py-10">
      <Link href="/components" className="block text-xs uppercase tracking-widest text-neutral-500 mb-8 hover:text-white transition">
        Folio UI
      </Link>
      <p className="text-xs uppercase tracking-widest text-neutral-600 mb-3">Components</p>
      <nav className="flex flex-col gap-1">
        {components.map(c => (
          <Link
            key={c.slug}
            href={`/components/${c.slug}`}
            className={`text-sm py-1.5 px-2 rounded transition ${
              pathname === `/components/${c.slug}`
                ? 'text-white bg-neutral-800'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            {c.name}
          </Link>
        ))}
      </nav>
    </aside>
  )
}