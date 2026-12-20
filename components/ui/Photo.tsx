import NextImage, { type ImageProps } from "next/image";
import { blurFor } from "@/config/blur";

/** next/image plus a soft blurred preview while the real photo loads. */
export default function Photo(props: ImageProps) {
  const blur = typeof props.src === "string" ? blurFor(props.src) : undefined;
  return <NextImage {...props} {...(blur ? { placeholder: "blur" as const, blurDataURL: blur } : {})} />;
}
