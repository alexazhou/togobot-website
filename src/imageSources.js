// 图片的 CDN 基址：Cloudflare R2 公开地址（当前为 r2.dev 测试地址）。
// 需要回退到同源静态图片（Cloudflare Pages 自带的 /images/...）时，把 IMAGE_BASE 设为 ''。
export const IMAGE_BASE = 'https://pub-251cc6576f574545a807ee8b4173d622.r2.dev';

// 逻辑路径（/images/xxx.png）→ 实际访问地址
export function cdnUrl(src) {
  return /^https?:\/\//.test(src) ? src : IMAGE_BASE + src;
}

// 图片的 WebP 版本路径：同名 .webp（无损 WebP，由原始 PNG 转出，像素无损）。
// 用法：<picture><source type="image/webp" :srcset="webpFor(cdnUrl(src))" /><img :src="cdnUrl(src)" /></picture>
// 支持 WebP 的浏览器（Chrome / Edge / Firefox / Safari 14+）走 WebP，其余自动回退原 PNG。
export function webpFor(src) {
  return src.replace(/\.(png|jpe?g)$/i, '.webp');
}
