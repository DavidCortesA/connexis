// Contenido de la página /servicios/seguridad-electronica (textos entregados por el cliente).
// Se usa en la página, en el schema y en /llms-full.txt, para que todo salga de un solo lugar.
import type { IconName } from './services';

export const segIntro = {
  h1: 'Seguridad electrónica para proteger las instalaciones de su empresa.',
  lead: 'Instalamos soluciones de videovigilancia, alarmas y control de acceso para ayudarle a proteger sus instalaciones, supervisar actividades y controlar quién entra a sus espacios.',
  problemasTitulo: 'Problemas',
  solucionesTitulo: 'Soluciones',
  beneficiosTitulo: 'Beneficios',
};

export const segProblemas: { icon: IconName; title: string; text: string }[] = [
  { icon: 'Eye', title: 'Puntos ciegos', text: 'Áreas sin vigilancia en accesos, estacionamientos o almacenes.' },
  { icon: 'KeyRound', title: 'Accesos sin control', text: 'Dificultad para saber quién entra y sale de las instalaciones.' },
  { icon: 'TriangleAlert', title: 'Falta de protección', text: 'Ausencia de alarmas o sistemas de detección de intrusiones.' },
];

export const segSoluciones: { icon: IconName; title: string; text: string }[] = [
  { icon: 'Cctv', title: 'Videovigilancia', text: 'Cámaras IP, grabación y visualización remota desde dispositivos móviles.' },
  { icon: 'IdCard', title: 'Control de acceso', text: 'Sistemas con tarjetas, huellas, códigos o biometría facial para gestionar entradas y áreas restringidas.' },
  { icon: 'BellRing', title: 'Alarmas y protección perimetral', text: 'Sensores de intrusión y sirenas.' },
];

export const segBeneficios: { title: string; text: string }[] = [
  { title: 'Evidencia y control', text: 'Grabación clara y registro de quién entra a cada área.' },
  { title: 'Prevención', text: 'Las cámaras y alarmas disuaden intentos de robo.' },
  { title: 'Desde su celular', text: 'Vea cámaras y reciba alertas donde esté, de forma segura.' },
];
