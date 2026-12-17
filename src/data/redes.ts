// Contenido de la página /servicios/redes-empresariales (textos entregados por el cliente).
// Se usa en la página, en el schema y en /llms-full.txt, para que todo salga de un solo lugar.
import type { IconName } from './services';

export const redesIntro = {
  problemasTitulo: '¿Su red está respondiendo a las necesidades de su empresa?',
  problemasTexto: 'Una infraestructura de red inadecuada puede provocar paros de producción, interrupciones, lentitud y problemas de conectividad que afectan las operaciones.',
  problemasLista: 'En ConneXis podemos ayudarle a resolver situaciones como:',
  solucionesTitulo: 'Soluciones de conectividad e infraestructura para su empresa',
  beneficiosTitulo: 'Una red preparada para las necesidades de su negocio',
};

export const redesProblemas: { icon: IconName; title: string; text: string }[] = [
  { icon: 'Signal', title: 'Wi-Fi deficiente', text: 'Zonas sin cobertura o señal inestable.' },
  { icon: 'Gauge', title: 'Lentitud en la red', text: 'Problemas de rendimiento y conectividad.' },
  { icon: 'Split', title: 'Redes desorganizadas', text: 'Dispositivos y usuarios sin una segmentación adecuada.' },
  { icon: 'Server', title: 'Infraestructura insuficiente', text: 'Equipos que ya no responden al crecimiento de la empresa.' },
  { icon: 'Building2', title: 'Problemas entre sucursales', text: 'Dificultades para comunicar diferentes ubicaciones.' },
];

export const redesSoluciones: { icon: IconName; title: string; text: string; items: string[] }[] = [
  {
    icon: 'Network',
    title: 'Redes LAN y configuración de equipos',
    text: 'Diseño, implementación y configuración de redes empresariales mediante routers y switches.',
    items: ['Redes LAN.', 'Configuración de routers y switches.', 'Direccionamiento IP y subredes.', 'Enrutamiento y switching.', 'Segmentación mediante VLAN.'],
  },
  {
    icon: 'Wifi',
    title: 'Redes Wi-Fi empresariales',
    text: 'Implementación y optimización de redes inalámbricas para mejorar la cobertura y conectividad de sus instalaciones.',
    items: ['Instalación y configuración de puntos de acceso.', 'Evaluación de cobertura inalámbrica.', 'Planeación de redes Wi-Fi.', 'Optimización de señal y rendimiento.'],
  },
  {
    icon: 'Router',
    title: 'Interconexión de sucursales',
    text: 'Soluciones para conectar oficinas, sucursales y diferentes instalaciones de una organización.',
    items: ['Conectividad entre ubicaciones.', 'Configuración de equipos de comunicación.', 'Evaluación de alternativas de interconexión.'],
  },
  {
    icon: 'Cable',
    title: 'Cableado estructurado y fibra óptica',
    text: 'Infraestructura física para conectar equipos y dispositivos de red.',
    items: ['Cableado estructurado UTP.', 'Instalación y organización de racks.', 'Patch panels y nodos de red.', 'Enlaces de fibra óptica.'],
  },
  {
    icon: 'Gauge',
    title: 'Diagnóstico y optimización de redes',
    text: 'Identificación de problemas y oportunidades de mejora en infraestructuras existentes.',
    items: ['Diagnóstico de conectividad.', 'Revisión de configuraciones.', 'Identificación de problemas de rendimiento.', 'Optimización de infraestructura.', 'Mantenimiento de redes.'],
  },
];

export const redesBeneficios: { title: string; text: string }[] = [
  { title: 'Mayor estabilidad', text: 'Infraestructura correctamente dimensionada y configurada.' },
  { title: 'Mejor cobertura', text: 'Conectividad inalámbrica adaptada a las instalaciones.' },
  { title: 'Mayor organización', text: 'Separación y administración de usuarios y dispositivos.' },
  { title: 'Mejor rendimiento', text: 'Identificación y solución de problemas de conectividad.' },
  { title: 'Capacidad de crecimiento', text: 'Infraestructura preparada para nuevas necesidades.' },
];
