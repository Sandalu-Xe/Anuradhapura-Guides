import type { ReactNode } from "react";
import { SiteImage } from "./site-image";

type PhotoCardProps = {
  src: string;
  alt: string;
  sizes: string;
  className: string;
  captionClassName?: string;
  children: ReactNode;
};

export function PhotoCard({ src, alt, sizes, className, captionClassName, children }: PhotoCardProps) {
  return (
    <figure className={className}>
      <SiteImage src={src} alt={alt} sizes={sizes} fill />
      <figcaption className={captionClassName}>{children}</figcaption>
    </figure>
  );
}
