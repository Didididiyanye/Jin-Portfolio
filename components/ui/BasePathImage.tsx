import Image, { type ImageProps } from "next/image";
import { withBasePath } from "@/lib/base-path";

type BasePathImageProps = Omit<ImageProps, "src"> & {
  src: ImageProps["src"];
};

export function BasePathImage({ src, ...props }: BasePathImageProps) {
  const resolvedSrc =
    typeof src === "string"
      ? withBasePath(src)
      : src && typeof src === "object" && "src" in src
        ? { ...src, src: withBasePath(src.src) }
        : src;

  return <Image src={resolvedSrc} {...props} />;
}
