"use client";
import Image from "next/image";
import { useState } from "react";
export function Art({
  image,
  alt,
  detail = false,
}: {
  image: string;
  alt: string;
  detail?: boolean;
}) {
  const [failed, setFailed] = useState("");
  return (
    <Image
      className={detail ? "art-detail" : undefined}
      src={
        failed === image
          ? "/images/unavailable.svg"
          : "/images/" + image + ".svg"
      }
      alt={failed === image ? "Product illustration unavailable" : alt}
      width={640}
      height={500}
      unoptimized
      onError={() => setFailed(image)}
    />
  );
}
