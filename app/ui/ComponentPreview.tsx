'use client'

type Props = {
  name: string
}

export default function ComponentPreview({ name }: Props) {
  const slug = name.toLowerCase()

  return (
    <div className="border border-neutral-800 p-12 flex items-center justify-center min-h-40 bg-neutral-900">
      {slug === 'button' && (
        <div className="flex gap-4">
          <button className="bg-amber-500 text-neutral-950 px-5 py-2 text-sm font-medium hover:bg-amber-400 transition">
            Primary
          </button>
          <button className="border border-neutral-600 text-white px-5 py-2 text-sm font-medium hover:border-white transition">
            Ghost
          </button>
          <button className="bg-red-900 text-red-200 px-5 py-2 text-sm font-medium hover:bg-red-800 transition">
            Destructive
          </button>
        </div>
      )}

      {slug === 'badge' && (
        <div className="flex gap-4">
          <span className="text-xs uppercase tracking-widest border border-amber-500 text-amber-500 px-2 py-1">Stable</span>
          <span className="text-xs uppercase tracking-widest border border-neutral-500 text-neutral-400 px-2 py-1">Beta</span>
          <span className="text-xs uppercase tracking-widest border border-red-500 text-red-400 px-2 py-1">Deprecated</span>
        </div>
      )}

      {slug === 'input' && (
        <div className="flex flex-col gap-4 w-72">
          <div>
            <label className="text-xs uppercase tracking-widest text-neutral-500 block mb-2">Email</label>
            <input
              type="text"
              placeholder="Enter your email"
              className="w-full bg-neutral-950 border border-neutral-700 text-white px-4 py-2 text-sm placeholder-neutral-600 focus:outline-none focus:border-amber-500 transition"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-neutral-500 block mb-2">Error state</label>
            <input
              type="text"
              placeholder="Invalid value"
              className="w-full bg-neutral-950 border border-red-500 text-white px-4 py-2 text-sm placeholder-neutral-600 focus:outline-none"
            />
            <p className="text-xs text-red-400 mt-1">This field is required</p>
          </div>
        </div>
      )}
    </div>
  )
}