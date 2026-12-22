import type { ImageMetadata } from 'astro';
// Fotos em src/fotos/<nome do arquivo da obra>/. O nome da foto vira legenda ("01 Fachada.jpg" → "Fachada").
const todas = import.meta.glob<{ default: ImageMetadata }>('/src/fotos/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true });
const deCamera = /^(img|dsc|dscn|foto|image|whatsapp|pxl|screenshot)\b/i;

export function fotosDe(id: string) {
  return Object.entries(todas)
    .filter(([caminho]) => caminho.startsWith(`/src/fotos/${id}/`))
    .sort(([a], [b]) => a.localeCompare(b, 'pt-BR', { numeric: true }))
    .map(([caminho, m]) => {
      const nome = caminho.split('/').pop()!.replace(/\.\w+$/, '').replace(/[-_]+/g, ' ').replace(/^\d+\s*/, '').trim();
      return { img: m.default, legenda: deCamera.test(nome) || !/[a-zà-ú]{3}/i.test(nome) ? undefined : nome };
    });
}
