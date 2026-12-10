/**
 * Registro centralizado de imágenes incrustadas a nivel de código.
 * Para reemplazar por fotos reales:
 * 1. Coloca las fotos en `src/assets/models/` (ej. `crepo.jpg`).
 * 2. Impórtalas aquí: `import crepoImg from '../assets/models/crepo.jpg';`
 * 3. Asígnalas en `MODEL_IMAGES`.
 */

function createEditorialPlaceholder(label: string, primaryHex: string, secondaryHex: string): string {
  const initials = label.slice(0, 2).toUpperCase();
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="480" height="580" viewBox="0 0 480 580">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#140418" />
          <stop offset="48%" stop-color="${primaryHex}" />
          <stop offset="100%" stop-color="${secondaryHex}" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="38%" r="48%">
          <stop offset="0%" stop-color="#f43f5e" stop-opacity="0.35" />
          <stop offset="100%" stop-color="#070209" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="480" height="580" fill="url(#bg)" />
      <rect width="480" height="580" fill="url(#glow)" />
      <rect x="20" y="20" width="440" height="540" fill="none" stroke="#f43f5e" stroke-opacity="0.25" stroke-width="1.5" rx="14" />
      <circle cx="240" cy="220" r="88" fill="#09020b" fill-opacity="0.65" stroke="#fb7185" stroke-opacity="0.7" stroke-width="2" />
      <circle cx="240" cy="220" r="76" fill="none" stroke="#a855f7" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="4 4" />
      <text x="240" y="242" text-anchor="middle" font-family="Georgia, serif" font-size="60" font-weight="700" fill="#ffe4e6">${initials}</text>
      <line x1="160" y1="362" x2="320" y2="362" stroke="#f43f5e" stroke-opacity="0.45" stroke-width="1" />
      <text x="240" y="405" text-anchor="middle" font-family="Georgia, serif" font-size="28" font-weight="700" fill="#ffffff" letter-spacing="4">${label.toUpperCase()}</text>
      <text x="240" y="438" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="#e9d5ff" opacity="0.75" letter-spacing="3">JRZ RENTA PASIÓN • COMPAÑÍA</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const MODEL_IMAGES: Record<string, string> = {
  crepo: createEditorialPlaceholder('Crepo', '#7f1d1d', '#1c051f'),
  latouche: createEditorialPlaceholder('Latouche', '#581c87', '#190512'),
  prosti: createEditorialPlaceholder('Prosti', '#881337', '#1a0624'),
  villancico: createEditorialPlaceholder('Villancico', '#4c1d95', '#110315'),
  cherry: createEditorialPlaceholder('Cherry', '#9f1239', '#1e0621'),
  jox: createEditorialPlaceholder('Jox', '#6b21a8', '#150311'),
  mini: createEditorialPlaceholder('Mini', '#831843', '#1d0525'),
  manillo: createEditorialPlaceholder('Manillo', '#3b0764', '#0c020b'),
};

export function resolveModelImage(imageKey: string, stageName: string): string {
  return MODEL_IMAGES[imageKey] ?? createEditorialPlaceholder(stageName, '#581c87', '#120315');
}
