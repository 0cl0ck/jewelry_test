/* Brand crest — 5-petal abstract floral logo (multi-path SVG). */
export default function BrandCrest({ size = 48 }: { size?: number }) {
  const petal = 'M24 24 C 19 14 19 6 24 3 C 29 6 29 14 24 24 Z'
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Emblème de la marque"
    >
      {[0, 72, 144, 216, 288].map((angle) => (
        <path
          key={angle}
          d={petal}
          fill="white"
          fillOpacity={0.92}
          transform={`rotate(${angle} 24 24)`}
        />
      ))}
      <circle cx="24" cy="24" r="2.6" fill="#020202" />
    </svg>
  )
}
