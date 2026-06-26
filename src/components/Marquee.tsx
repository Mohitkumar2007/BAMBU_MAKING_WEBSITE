const WORDS = [
  'Bamboo Cottages',
  'Duplex Houses',
  'Tree Houses',
  'Elevated Homes',
  'A-Shape Duplexes',
  'Pinewood Interiors',
  'Eco-Friendly',
  'Hand-Crafted',
]

export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-bark-700 bg-bark-800 py-5">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {[...WORDS, ...WORDS].map((w, i) => (
          <span key={i} className="flex items-center gap-10 text-lg font-medium text-cream-200/80">
            {w}
            <span className="text-bamboo-400">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
