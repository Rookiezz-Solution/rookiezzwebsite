/**
 * Clay's studio-photo strip: staggered pictures drifting slowly sideways, forever.
 * The list is drawn twice so the loop is seamless; the copy is hidden from screen readers.
 */
export function PhotoStrip({ photos }: { photos: { src: string; alt: string }[] }) {
  const sizes = [
    "w-[clamp(240px,28vw,420px)] aspect-square mt-0",
    "w-[clamp(240px,30vw,440px)] aspect-[5/4] mt-[clamp(32px,4vw,64px)]",
    "w-[clamp(220px,26vw,380px)] aspect-[4/5] mt-[clamp(12px,1.5vw,24px)]",
    "w-[clamp(240px,29vw,430px)] aspect-[4/3] mt-[clamp(48px,6vw,96px)]",
  ];
  const row = (copy: boolean) =>
    photos.map((p, i) => (
      <li key={`${copy}-${i}`} aria-hidden={copy || undefined} className={`shrink-0 pr-[clamp(24px,4vw,72px)]`}>
        <div className={`overflow-hidden rounded-[6px] ${sizes[i % sizes.length]}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.src} alt={copy ? "" : p.alt} loading="lazy" className="size-full object-cover object-left-top" />
        </div>
      </li>
    ));
  return (
    <div className="photo-strip">
      <ul className="photo-track items-start">
        {row(false)}
        {row(true)}
      </ul>
    </div>
  );
}
