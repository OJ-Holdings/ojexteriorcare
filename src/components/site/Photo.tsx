import { photoSet, photoUrl } from "./media";

type PhotoProps = {
  name: string;
  alt: string;
  /** width / height */
  ratio: number;
  /** How wide it shows. On phones say about 70vw for a full-width photo: sharp enough on a 3x screen at half the download. */
  sizes: string;
  className?: string;
  /** The first photo on the page: load it right away. One per page, and the build preloads it. */
  priority?: boolean;
};

const Photo = ({ name, alt, ratio, sizes, className, priority = false }: PhotoProps) => (
  <picture>
    <source type="image/avif" srcSet={photoSet(name)} sizes={sizes} />
    <img
      src={photoUrl(name, "800.webp")}
      alt={alt}
      width={800}
      height={Math.round(800 / ratio)}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      {...(priority ? { fetchpriority: "high" } : {})}
      draggable={false}
      className={className}
    />
  </picture>
);

export default Photo;
