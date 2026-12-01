/**
 * YouTube のサムネイル。mqdefault は動画と同じ 16:9 で、黒い帯が入らない。
 * hqdefault は 4:3 に黒い帯が付いていて、16:9 の枠に収めると端を切ることになる（サムネイルの改変は規約で禁止）。
 * ブラウザ側の部品からも使うので、カタログ（catalog.json）を読み込む catalog.ts には置かない
 */
export function thumbOf(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`;
}

/**
 * チャンネルのアイコンを、出す大きさに近い版で取る。カタログには幅 800px の版（`=s800-`）が入っているが、
 * URL の `=s<幅>-` を変えれば YouTube 側がその幅で返す。Vercel の画像変換を通さずに済ませるためのもの。
 * サムネイル（i.ytimg.com）のように `=s<幅>-` を持たない URL はそのまま返す
 */
export function iconAt(url: string, size: number): string {
  return url.replace(/=s\d+-/, `=s${size}-`);
}
