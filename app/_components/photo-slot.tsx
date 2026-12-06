import Image from "next/image";
import type { GalleryItem } from "../_data/projects";
import { LoopVideo } from "./loop-video";

// A project image, or (with `play`) its video: a short, silent loop that
// shows the poster until it starts.
export function PhotoSlot({
  item,
  sizes,
  priority = false,
  play = false,
  className = "",
}: {
  item: GalleryItem;
  sizes: string;
  priority?: boolean;
  play?: boolean;
  className?: string;
}) {
  if (play && item.video) {
    return (
      <div className={`relative overflow-hidden bg-white ${className}`}>
        <LoopVideo
          src={item.video}
          poster={item.src.src}
          label={item.alt}
          className="size-full object-contain"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-panel-2 ${className}`}>
      <Image
        src={item.src}
        alt={item.alt}
        sizes={sizes}
        preload={priority}
        placeholder="blur"
        className="size-full object-cover"
      />
      {item.video && (
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white">
          <svg viewBox="0 0 16 16" className="size-3" fill="currentColor" aria-hidden="true">
            <path d="M5 3.5v9l7-4.5z" />
          </svg>
          Animation
        </span>
      )}
    </div>
  );
}
