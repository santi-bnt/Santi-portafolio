"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type ProjectImageData = {
  src: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
};

export function ProjectImage({ image, sizes, className = "" }: { image: ProjectImageData; sizes: string; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const width = image.width || 1000;
  const height = image.height || 1000;

  useEffect(() => {
    if (isOpen) dialog.current?.showModal();
  }, [isOpen]);

  return <>
    <button className={`project-image-trigger ${className}`} type="button" aria-label={`Enlarge image: ${image.caption}`} onClick={() => setIsOpen(true)}>
      <Image src={image.src} alt={image.alt} width={width} height={height} sizes={sizes} />
    </button>
    {isOpen && <dialog className="project-image-dialog" ref={dialog} aria-label={image.caption} onClose={() => setIsOpen(false)} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <button className="project-image-close" type="button" aria-label="Close enlarged image" onClick={() => dialog.current?.close()}>Close</button>
      <Image src={image.src} alt={image.alt} width={width} height={height} sizes="90vw" />
      <p>{image.caption}</p>
    </dialog>}
  </>;
}
