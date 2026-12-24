import type { ComponentProps } from "react";
import manifest from "../_data/images.generated.json";

type ImageAsset = (typeof manifest)[keyof typeof manifest];
type SiteImageProps = Omit<ComponentProps<"img">, "src" | "srcSet" | "alt"> & {
  src: string;
  alt: string;
  fill?: boolean;
};

export function imageAsset(src: string): ImageAsset | undefined {
  return Object.hasOwn(manifest, src) ? manifest[src as keyof typeof manifest] : undefined;
}

export function SiteImage({ src, alt, fill, sizes, width, height, loading = "lazy", style, ...props }: SiteImageProps) {
  const asset = imageAsset(src);
  const variant = asset?.variants.find((candidate) => candidate.width >= 480) ?? asset?.variants.at(-1);
  const responsive = asset && asset.variants.length > 1;
  return (
    // Variants are resized during the build and served as immutable static files.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...props}
      alt={alt}
      width={fill ? undefined : width ?? asset?.width}
      height={fill ? undefined : height ?? asset?.height}
      loading={loading}
      decoding="async"
      style={fill ? { position: "absolute", inset: 0, width: "100%", height: "100%", ...style } : style}
      sizes={responsive ? sizes ?? (width ? `${width}px` : "100vw") : undefined}
      srcSet={responsive ? asset.variants.map(({ url, width }) => `${url} ${width}w`).join(", ") : undefined}
      src={variant?.url ?? src}
    />
  );
}
