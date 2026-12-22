// Makes a small, brighter copy of a photo the merchant picks, so the demo can keep it
// in localStorage. The real product sends the original to the image service.
export async function shrinkPhoto(file: File, max = 560): Promise<string> {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * k);
  const h = Math.round(bmp.height * k);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.filter = 'brightness(1.07) contrast(1.08) saturate(1.06)';
  ctx.drawImage(bmp, 0, 0, w, h);
  bmp.close();
  return canvas.toDataURL('image/jpeg', 0.8);
}
