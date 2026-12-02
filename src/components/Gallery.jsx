import { useState } from 'react'

// Large preview plus a thumbnail strip. The first image is the primary visual.
export default function Gallery({ images }) {
  const [i, setI] = useState(0)
  const cur = images[i]
  return (
    <figure>
      <div className="overflow-hidden rounded border border-line bg-white shadow-sm">
        <img src={cur.src} alt={cur.alt} width={cur.w} height={cur.h} loading="lazy" className="mx-auto max-h-[420px] w-full object-contain" />
      </div>
      <figcaption className="mt-2 text-sm text-muted">{cur.caption}</figcaption>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Screenshots">
        {images.map((im, n) => (
          <button key={im.src} role="tab" aria-selected={n === i} aria-label={im.caption} onClick={() => setI(n)}
            className={`h-14 w-20 shrink-0 overflow-hidden rounded border bg-white transition-colors ${n === i ? 'border-forest ring-1 ring-forest' : 'border-line hover:border-forest'}`}>
            <img src={im.src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
          </button>
        ))}
      </div>
    </figure>
  )
}
