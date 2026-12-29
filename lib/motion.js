// Describes an entrance (and optional hover) animation. The movement itself is
// in styles/globals.css; public/site.js only decides when it starts.
//
// when: ""    starts when the element scrolls into view
//       "far" the same, but 100px further in
//       "g"   starts together with its parent [data-g] trigger
//       "now" starts as soon as the page is painted
const px = (v) => (typeof v === "number" ? `${v}px` : v);

export function motion({ when = "", x, y, scale, rotate, rotateX, rotateY, opacity, t, d, ease, hover, hoverT, style } = {}) {
  const vars = {
    "--x": px(x),
    "--y": px(y),
    "--s": scale,
    "--r": rotate,
    "--rx": rotateX,
    "--ry": rotateY,
    "--o": opacity,
    "--t": t && `${t}s`,
    "--d": d && `${+d.toFixed(2)}s`,
    "--e": ease && `var(--${ease})`,
    "--h": hover,
    "--ht": hoverT,
  };
  for (const k in vars) if (vars[k] === undefined || vars[k] === 0) delete vars[k];
  return { "data-a": when, "data-h": hover ? "" : undefined, style: { ...vars, ...style } };
}

// Hover only, with the springy movement the site already used.
export const spring = (hover) => ({ "data-h": "", style: { "--h": hover, "--ht": "1.1s var(--s400)" } });
