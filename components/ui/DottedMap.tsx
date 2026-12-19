export function DottedMap() {
  return (
    <div className="absolute inset-0 opacity-30 md:opacity-20 pointer-events-none overflow-hidden">
      <img
        loading="lazy"
        decoding="async"
        src="/world-map-dotted.png"
        alt="World Map"
        className="absolute top-1/2 left-1/2 w-[80%] md:w-[50%] -translate-x-1/2 -translate-y-1/2 opacity-100 md:opacity-25"
      />
    </div>
  );
}
