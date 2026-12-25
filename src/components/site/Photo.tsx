import { photoSet, photoUrl } from "./media";

type PhotoProps = {
  name: string;
  alt: string;
  /** width / height */
  ratio: number;
  /** Full-width photos say 66vw on phones, not 92vw: 3x screens then take the 800px file and 2x screens the 480px one, sharp enough at half the size */
  sizes?: string;
  className?: string;
  /** First thing on screen: load it right away */
  priority?: boolean;
};

const Photo = ({ name, alt, ratio, sizes = "(min-width: 1024px) 33vw, 70vw", className = "", priority = false }: PhotoProps) => (
  <picture>
    <source type="image/avif" srcSet={photoSet(name)} sizes={sizes} />
    <img
      src={photoUrl(name, "800.webp")}
      alt={alt}
      width={800}
      height={Math.round(800 / ratio)}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      {...(priority ? { fetchpriority: "high" } : {})}
      draggable={false}
      className={className}
    />
  </picture>
);

export default Photo;
