// Contenido de la página /servicios/ciberseguridad (textos entregados por el cliente).
// Se usa en la página, en el schema y en /llms-full.txt, para que todo salga de un solo lugar.
import type { IconName } from './services';

export const ciberIntro = {
  /** Frase destacada del hero (negritas) y texto que la acompaña. */
  leadTitulo: 'Identifique vulnerabilidades y fortalezca la seguridad de su empresa.',
  leadTexto: 'Ayudamos a las empresas a identificar riesgos, evaluar sus vulnerabilidades y mejorar la protección de sus redes, sistemas y dispositivos.',
  riesgosTitulo: 'Riesgos comunes',
  solucionesTitulo: 'Soluciones de ciberseguridad',
  mejorarTitulo: '¿Qué buscamos mejorar?',
  beneficiosTitulo: 'Beneficios',
};

export const ciberRiesgos: { icon: IconName; title: string; text: string }[] = [
  { icon: 'TriangleAlert', title: 'Vulnerabilidades en sistemas y redes', text: 'Configuraciones débiles, equipos desactualizados y servicios expuestos.' },
  { icon: 'KeyRound', title: 'Accesos inseguros', text: 'Contraseñas débiles, cuentas compartidas y permisos inadecuados.' },
  { icon: 'Bug', title: 'Amenazas informáticas', text: 'Malware, phishing y accesos no autorizados.' },
];

export const ciberSoluciones: { icon: IconName; title: string; text: string }[] = [
  { icon: 'ScanSearch', title: 'Diagnóstico y análisis de vulnerabilidades', text: 'Evaluación de redes, sistemas y dispositivos para identificar debilidades de seguridad y recomendar acciones correctivas.' },
  { icon: 'BrickWall', title: 'Seguridad perimetral y protección de redes', text: 'Implementación y configuración de firewalls, listas de acceso (ACL), VPN y sistemas de prevención de intrusos (IPS), según la solución contratada.' },
  { icon: 'ShieldCheck', title: 'Protección de equipos y dispositivos', text: 'Soluciones de protección para computadoras y dispositivos empresariales frente a malware y otras amenazas informáticas.' },
  { icon: 'LockKeyhole', title: 'Pruebas de penetración y hacking ético', text: 'Pruebas autorizadas para identificar vulnerabilidades y evaluar la seguridad de sistemas y redes dentro de un alcance previamente definido.' },
];

export const ciberMejorar: string[] = [
  'Reducir vulnerabilidades.',
  'Fortalecer los controles de acceso.',
  'Mejorar la protección de redes, sistemas y dispositivos.',
  'Identificar riesgos antes de que se conviertan en incidentes.',
];

export const ciberBeneficios: { title: string; text: string }[] = [
  { title: 'Continuidad operativa', text: 'Menos paros de producción por virus, secuestro de datos o caídas de red.' },
  { title: 'Decisiones con información', text: 'Un informe claro de riesgos para invertir donde más importa.' },
  { title: 'Riesgos identificados', text: 'Conocer las vulnerabilidades y debilidades que requieren atención.' },
];
