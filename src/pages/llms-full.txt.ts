// /llms-full.txt: versión larga en Markdown de todo el contenido del sitio, pensada para asistentes y
// buscadores de IA (ChatGPT, Claude, Perplexity, Gemini…). Se genera en el build desde los mismos datos
// que usan las páginas, así que nunca queda desactualizada. El resumen corto está en /llms.txt.
import type { APIRoute } from 'astro';
import { SITE, fullAddress } from '../data/site';
import { services, mentionOnly } from '../data/services';
import { redesIntro, redesProblemas, redesSoluciones, redesBeneficios } from '../data/redes';
import { segIntro, segProblemas, segSoluciones, segBeneficios } from '../data/seguridad-electronica';
import { ciberIntro, ciberRiesgos, ciberSoluciones, ciberMejorar, ciberBeneficios } from '../data/ciberseguridad';

const url = (path: string) => `${SITE.url}${path}`;

function servicioRedes() {
  const s = services.find((x) => x.slug === 'redes-empresariales')!;
  return [
    `### ${s.name}`,
    `Página: ${url(`/servicios/${s.slug}`)}`,
    '',
    `${s.h1}. ${s.lead}`,
    '',
    `**${redesIntro.problemasTitulo}** ${redesIntro.problemasTexto} ${redesIntro.problemasLista}`,
    ...redesProblemas.map((p) => `- ${p.title}: ${p.text}`),
    '',
    `**${redesIntro.solucionesTitulo}**`,
    '',
    ...redesSoluciones.flatMap((x) => [`#### ${x.title}`, x.text, ...x.items.map((i) => `- ${i}`), '']),
    `**${redesIntro.beneficiosTitulo}**`,
    ...redesBeneficios.map((b) => `- ${b.title}: ${b.text}`),
  ].join('\n');
}

function servicioCiberseguridad() {
  const s = services.find((x) => x.slug === 'ciberseguridad')!;
  return [
    `### ${s.name}`,
    `Página: ${url(`/servicios/${s.slug}`)}`,
    '',
    `${s.h1}. ${s.lead}`,
    '',
    `**${ciberIntro.riesgosTitulo}**`,
    ...ciberRiesgos.map((r) => `- ${r.title}: ${r.text}`),
    '',
    `**${ciberIntro.solucionesTitulo}**`,
    '',
    ...ciberSoluciones.flatMap((x) => [`#### ${x.title}`, x.text, '']),
    `**${ciberIntro.mejorarTitulo}**`,
    ...ciberMejorar.map((m) => `- ${m}`),
    '',
    `**${ciberIntro.beneficiosTitulo}**`,
    ...ciberBeneficios.map((b) => `- ${b.title}: ${b.text}`),
  ].join('\n');
}

function servicioSeguridad() {
  const s = services.find((x) => x.slug === 'seguridad-electronica')!;
  return [
    `### ${s.name}`,
    `Página: ${url(`/servicios/${s.slug}`)}`,
    '',
    `${s.h1} ${s.lead}`,
    '',
    `**${segIntro.problemasTitulo}**`,
    ...segProblemas.map((p) => `- ${p.title}: ${p.text}`),
    '',
    `**${segIntro.solucionesTitulo}**`,
    ...segSoluciones.map((x) => `- ${x.title}: ${x.text}`),
    '',
    `**${segIntro.beneficiosTitulo}**`,
    ...segBeneficios.map((b) => `- ${b.title}: ${b.text}`),
  ].join('\n');
}

export const GET: APIRoute = () => {
  const body = [
    `# ${SITE.name}: contenido completo del sitio`,
    '',
    `> ${SITE.slogan}. ${SITE.description}`,
    '',
    `Resumen corto: ${url('/llms.txt')} · Sitio: ${url('/')}`,
    '',
    '## Datos de la empresa',
    '',
    `- Nombre: ${SITE.name}`,
    `- Qué hace: ${SITE.tagline}`,
    `- Dirección: ${fullAddress}, México`,
    `- Teléfono y WhatsApp: ${SITE.phone}`,
    `- Correo: ${SITE.email}`,
    `- Horario: ${SITE.hoursLabel}`,
    `- Zona de servicio: ${SITE.areaServed.join(', ')}`,
    '- Cómo empezar: se solicita desde el formulario de contacto o por WhatsApp; un especialista responde y agenda un diagnóstico o visita.',
    '',
    '## Servicios',
    '',
    servicioRedes(),
    '',
    servicioCiberseguridad(),
    '',
    servicioSeguridad(),
    '',
    '### Otros servicios de infraestructura',
    ...mentionOnly.map((m) => `- ${m.name}: ${m.text}`),
    '',
    '## Páginas',
    '',
    `- [Inicio](${url('/')})`,
    `- [Servicios](${url('/servicios')})`,
    ...services.map((s) => `- [${s.name}](${url(`/servicios/${s.slug}`)})`),
    `- [Solicitar servicio de redes](${url('/evaluacion')})`,
    `- [Contacto](${url('/contacto')})`,
    `- [Aviso de privacidad](${url('/aviso-privacidad')})`,
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
