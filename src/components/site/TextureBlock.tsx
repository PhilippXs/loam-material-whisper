import { textures } from "./textures";

export function TextureBlock({
  texture = "plaster",
  className = "",
  ratio = "4 / 3",
  label,
}: {
  texture?: string;
  className?: string;
  ratio?: string;
  label?: string;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden ${className}`}
      style={{ aspectRatio: ratio, background: textures[texture] ?? textures["plaster"] }}
      role="img"
      aria-label={label ?? `${texture} material texture`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] mix-blend-overlay"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, rgba(255,255,255,0.10) 0px, rgba(255,255,255,0.10) 1px, transparent 1px, transparent 4px)",
        }}
      />
    </div>
  );
}