// Páginas con imagen Open Graph propia (1200x630). Las imágenes se generan con
// `npm run og` (scripts/generate-og.mjs) y se guardan en public/og/<slug>.jpg.
// Si cambia un título o se agrega una página, edita esta lista y vuelve a correr el script.
// Las páginas que no están aquí (404, gracias) usan /og-default.jpg.

export type OgPage = {
  /** Nombre del archivo: public/og/<slug>.jpg */
  slug: string;
  /** Ruta pública de la página (sin diagonal final). */
  path: string;
  eyebrow: string;
  title: string;
  /** Foto de src/assets/images (sin extensión). Sin foto se usa el isotipo de la marca. */
  photo?: string;
};

export const OG_PAGES: OgPage[] = [
  { slug: 'home', path: '/', eyebrow: 'Redes · Ciberseguridad · Seguridad electrónica', title: 'Tecnología para conectar, proteger y fortalecer su empresa' },
  { slug: 'servicios', path: '/servicios', eyebrow: 'Nuestros servicios', title: 'Soluciones tecnológicas para empresas y organizaciones públicas y privadas' },
  { slug: 'servicios-redes-empresariales', path: '/servicios/redes-empresariales', eyebrow: 'Redes e infraestructura de comunicaciones', title: 'Redes empresariales confiables para mantener su negocio conectado', photo: 'cables-utp-patch-panel' },
  { slug: 'servicios-ciberseguridad', path: '/servicios/ciberseguridad', eyebrow: 'Ciberseguridad', title: 'Proteja la información de su empresa antes de que alguien más la encuentre', photo: 'sala-servidores-cableado-red' },
  { slug: 'servicios-seguridad-electronica', path: '/servicios/seguridad-electronica', eyebrow: 'Seguridad electrónica', title: 'Seguridad electrónica para proteger las instalaciones de su empresa', photo: 'camaras-videovigilancia' },
  { slug: 'evaluacion', path: '/evaluacion', eyebrow: 'Redes e infraestructura de comunicaciones', title: 'Redes empresariales confiables para mantener su negocio conectado', photo: 'cables-red-azules-conectados' },
  { slug: 'contacto', path: '/contacto', eyebrow: 'Contacto', title: 'Hablemos de la seguridad de su empresa' },
  { slug: 'aviso-privacidad', path: '/aviso-privacidad', eyebrow: 'Legal', title: 'Aviso de privacidad integral' },
  { slug: 'terminos', path: '/terminos', eyebrow: 'Legal', title: 'Términos y condiciones del sitio' },
];

export const ogPageFor = (path: string) => OG_PAGES.find((p) => p.path === path);
