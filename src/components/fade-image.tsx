'use client';

import Image, { type ImageProps } from 'next/image';
import { useEffect, useRef, useState } from 'react';

/**
 * 読み込めたらふわっと出す画像。読み込んだ順にいきなり現れるのを避ける。
 * 先に読み込み終わっていて onLoad が来ないこともあるので、出したときにも確かめる。
 *
 * 出すのは YouTube のサムネイルとチャンネルのアイコンだけなので、Vercel の画像変換は通さない（unoptimized）。
 * サムネイルは元が 320×180・約 10KB と小さく、変換しても軽くならないのに、元の画像×幅ごとに変換の料金がかかっていた
 * （2026-11 の Janify の費用の大半）。規約の「サムネイルを加工しない」にもこのほうが沿う
 */
export function FadeImage({ className = '', alt, ...props }: ImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (ref.current?.complete) setLoaded(true);
  }, []);

  return (
    <Image
      ref={ref}
      alt={alt}
      unoptimized
      onLoad={() => setLoaded(true)}
      className={`transition-opacity duration-300 ease-out ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
      {...props}
    />
  );
}
