/** One shared displacement map, stretched by the browser to each lens. */
export default function GlassLens() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <filter id="glass-refraction" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          {/* Auto sizing uses the filtered element, not the zero-sized SVG viewport. */}
          <feImage href="/glass-map.svg" preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="14" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}
