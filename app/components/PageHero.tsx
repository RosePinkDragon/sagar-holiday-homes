import type { ReactNode } from "react";
import type { PhotoId } from "@/content/photos";
import Photo from "./Photo";

/**
 * A page opens with one photo, then the title on the page ground. Nothing sits
 * on the picture: no chips, no scrim, no zoom. Facts go in the sentence under
 * the title, built by the caller from content/property.ts (CLAUDE.md rule 1).
 *
 * `photo` is a real villa photo (content/photos.ts). Without one the block
 * shows `caption`, naming the shot still needed. No stock photos: nothing on
 * this site may be mistaken for the property.
 */
export default function PageHero({
  photo,
  caption,
  title,
  children,
  priority = true,
}: {
  photo?: PhotoId;
  caption?: string;
  title: ReactNode;
  /** The lede: one short paragraph under the title. */
  children?: ReactNode;
  priority?: boolean;
}) {
  return (
    <>
      <div className="hero-photo">
        {photo ? (
          <Photo id={photo} sizes="100vw" priority={priority} />
        ) : (
          <p className="photo-caption">{caption}</p>
        )}
      </div>

      <header className="shell" style={{ paddingBlock: "clamp(1.75rem, 4vw, 3rem)" }}>
        <h1 className="type-display type-display-lg" style={{ fontSize: "var(--step-3)" }}>
          {title}
        </h1>
        {children ? <div className="measure mt-5">{children}</div> : null}
      </header>
    </>
  );
}
