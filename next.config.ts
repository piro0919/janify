import type { NextConfig } from 'next';
// 環境変数を確かめる。欠けていればビルドの頭で止まる
import './src/env';

const nextConfig: NextConfig = {
  // YouTube のサムネイルとアイコンは Vercel の画像変換を通さず、ブラウザが YouTube から直接読む（FadeImage・ambient.tsx）。
  // 変換は元の画像×幅ごとに料金がかかり、2026-11 の Janify の費用の大半だった。
  // remotePatterns を置かないので、/_next/image で外の画像を変換させることもできない
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // ほかのサイトの枠に入れさせない。YouTube のプレイヤーをこちらが枠に入れるのには関係しない
          { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // YouTube の埋め込みは、送り元が届かないと再生できない（エラー 153）。送り元を消す設定にしない
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};

export default nextConfig;
