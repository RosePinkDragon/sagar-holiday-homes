import Link from "next/link";
import type { PhotoId } from "@/content/photos";
import Photo from "./Photo";

/**
 * A photograph that leads somewhere. The frame stays put; on hover the picture
 * zooms to 1.03 inside it (globals.css `.photo-link`). The photo's own alt text
 * names the link for assistive tech, so nothing is written under it.
 */
export default function LinkedPhoto({
  id,
  href,
  ratio,
  sizes,
  priority = false,
  className = "",
}: {
  id: PhotoId;
  href: string;
  /** CSS aspect-ratio, e.g. "4 / 5". */
  ratio: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={`photo-link frame ${className}`} style={{ aspectRatio: ratio }}>
      <Photo id={id} sizes={sizes} priority={priority} />
    </Link>
  );
}
