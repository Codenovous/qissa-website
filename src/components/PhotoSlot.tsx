import Image from "next/image";
import type { Photo } from "@/content/photos";
import { showPlaceholders } from "@/content/site";
import { Arch } from "./Arch";
import { VideoLoop } from "./VideoLoop";

function Media({ photo, sizes }: { photo: Photo; sizes: string }) {
  if (photo.video) return <VideoLoop src={photo.video} poster={photo.poster} label={photo.alt} position={photo.position} />;
  return <Image src={photo.src!} alt={photo.alt} fill sizes={sizes} style={{ objectFit: "cover", objectPosition: photo.position }} />;
}

/** Arch-shaped image window. Renders the photo/video when present, otherwise an ornamental placeholder. */
export function PhotoSlot({ photo, comingLabel, className = "", sizes = "(max-width: 900px) 90vw, 30vw" }: {
  photo: Photo; comingLabel: string; className?: string; sizes?: string;
}) {
  return (
    <div className={`arch-frame ${className}`}>
      <div className="win">
        {photo.src || photo.video ? <Media photo={photo} sizes={sizes} /> : (
          <span className="lbl">
            <span>{comingLabel}</span>
            {showPlaceholders() && <span className="ph">{photo.need}</span>}
          </span>
        )}
      </div>
      <Arch w={300} h={400} lobes={6} inset={10} />
    </div>
  );
}

/** Square tile with a thin gold frame (Instagram strip, gallery). */
export function PhotoTile({ photo, className = "", sizes = "(max-width: 760px) 33vw, 16vw" }: { photo: Photo; className?: string; sizes?: string }) {
  return (
    <figure className={`tile ${className}`}>
      {photo.src || photo.video ? <Media photo={photo} sizes={sizes} /> : <span className="ph">{photo.need}</span>}
      {photo.video && <span className="tile-badge" aria-hidden="true">▶</span>}
    </figure>
  );
}
