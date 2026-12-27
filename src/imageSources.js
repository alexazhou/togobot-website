// 图片的 WebP 版本路径：同名 .webp（无损 WebP，由原始 PNG 转出，像素无损）。
// 用法：<picture><source type="image/webp" :srcset="webpFor(src)" /><img :src="src" /></picture>
// 支持 WebP 的浏览器（Chrome / Edge / Firefox / Safari 14+）走 WebP，其余自动回退原 PNG。
export function webpFor(src) {
  return src.replace(/\.(png|jpe?g)$/i, '.webp');
}
