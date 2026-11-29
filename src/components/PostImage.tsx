import Image from "next/image";
import { DocumentIcon } from "@/components/icons";

interface PostImageProps {
  src: string | null;
  /** Empty string when the image is decorative (e.g. inside a card next to its title). */
  alt: string;
  /** Shown on the placeholder when the post has no featured image. */
  label?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/**
 * The featured image in a fixed 16:9 frame, so the layout doesn't jump while it loads.
 * Posts with `featured_image: null` get a designed placeholder.
 */
export function PostImage({ src, alt, label, sizes, priority = false, className = "" }: PostImageProps) {
  return (
    <div className={`relative aspect-[16/9] overflow-hidden bg-accent-soft ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <ImagePlaceholder label={label} />
      )}
    </div>
  );
}

function ImagePlaceholder({ label }: { label?: string }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-accent"
      style={{
        backgroundImage:
          "repeating-linear-gradient(135deg, transparent 0 16px, color-mix(in oklab, var(--accent) 9%, transparent) 16px 17px)",
      }}
    >
      <span className="flex size-14 items-center justify-center rounded-full border border-accent/25 bg-surface/70 backdrop-blur-sm">
        <DocumentIcon className="size-6" />
      </span>
      {label && <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">{label}</span>}
    </div>
  );
}
