export const textures: Record<string, string> = {
  plaster:
    "radial-gradient(120% 90% at 20% 10%, #f7f4ec 0%, #eae2d2 45%, #d8ccb2 100%), linear-gradient(160deg, rgba(162,121,63,0.10), rgba(42,32,24,0.06))",
  walnut:
    "linear-gradient(155deg, #6b4a2c 0%, #4a3018 45%, #2f1d0f 100%), radial-gradient(80% 60% at 70% 20%, rgba(200,150,90,0.35), transparent 70%)",
  brass:
    "linear-gradient(140deg, #d9b475 0%, #a2793f 40%, #7c5b2e 70%, #c9a463 100%)",
  moss: "linear-gradient(150deg, #7a856a 0%, #5b6449 55%, #363d2b 100%)",
  oxblood: "linear-gradient(150deg, #8c433d 0%, #6b2e2a 55%, #3a1715 100%)",
  bouclé:
    "radial-gradient(60% 60% at 30% 30%, #f7f4ec, #e2d8c2 70%, #cfc2a6 100%)",
  stone: "linear-gradient(150deg, #cfc4ac 0%, #b3a78c 60%, #8b8069 100%)",
};

export type TextureName = keyof typeof textures;