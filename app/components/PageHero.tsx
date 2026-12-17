import type { ReactNode } from "react";
import type { PhotoId } from "@/content/photos";
import Photo from "./Photo";

/**
 * The place hero (taste-skill, sections 4 and layout-v4 section 3): one real
 * photograph under the header with nothing on it, then the words on the page
 * ground: the h1 on the left, the sub-line and the one main action on the
 * right. It enters once on load (globals.css `.enter`); nothing else moves.
 *
 * Facts go in the sentence, built by the caller from content/property.ts
 * (CLAUDE.md rule 1). Without a `photo` the block shows `caption`, naming the
 * shot still needed; no stock photos, nothing may be mistaken for the property.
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
  /** Right column: the sub-line, then at most one button. */
  children?: ReactNode;
  priority?: boolean;
}) {
  return (
    <>
      <div className="hero-photo enter-photo">
        {photo ? (
          <Photo id={photo} sizes="100vw" priority={priority} />
        ) : (
          <p className="photo-caption">{caption}</p>
        )}
      </div>

      <header className="shell hero-words">
        <h1 className="type-display type-display-lg enter" style={{ "--d": "0ms" } as React.CSSProperties}>
          {title}
        </h1>
        {children ? (
          <div className="hero-side enter" style={{ "--d": "140ms" } as React.CSSProperties}>
            {children}
          </div>
        ) : null}
      </header>
    </>
  );
}
