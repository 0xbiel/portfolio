import Image from "next/image";
import type { Photo } from "@/data/portfolio";

export default function PhotoFigure({ photo, shape, sizes }: { photo: Photo; shape: string; sizes: string }) {
  return (
    <figure>
      <div className={`relative overflow-hidden bg-[var(--surface)] ${shape}`}>
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover" />
      </div>
      {photo.caption && <figcaption className="editorial-kicker mt-3">{photo.caption}</figcaption>}
    </figure>
  );
}
