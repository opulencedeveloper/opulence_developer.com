// A responsive image from pre-sized files (assets/img). Width and height are
// always set, so the page never jumps while an image loads.
export default function Picture({ files, sizes, alt, className }) {
  const largest = files[files.length - 1];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={largest.src}
      srcSet={files.map((f) => `${f.src} ${f.width}w`).join(", ")}
      sizes={sizes}
      width={largest.width}
      height={largest.height}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
    />
  );
}
