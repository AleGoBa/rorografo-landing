export type ServiceCategory = 'diseno' | 'invitaciones' | 'sublimacion';

export interface ShowcaseProject {
  id: string;
  category: ServiceCategory;
  categoryLabel: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  year: string;
  scope: string;
  summary: string;
  deliverables: string[];
}

export interface WorkflowStepItem {
  number: string;
  title: string;
  detail: string;
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  external: boolean;
  copyValue: string;
}

export const BRAND = {
  name: 'Rorografo',
  logo: '/assets/aistudio/image_e9dc7e0b.png',
  disciplines: 'Diseño · Invitaciones · Sublimación',
  experience: 'Más de 16 años de experiencia',
  whatsappNumber: '524491170043',
  whatsappDisplay: '+52 449 117 0043',
  email: 'rorografo@gmail.com',
  facebook: 'rorografo',
  instagram: '@rorografo',
  tiktok: '@rorografo',
};

export const BENTO_SPOTLIGHTS: Record<'marca' | 'trayectoria' | 'cotizar', ShowcaseProject> = {
  marca: {
    id: 'marca-rorografo',
    category: 'diseno',
    categoryLabel: 'Estudio',
    title: 'Rorografo — Identidad y oficio gráfico',
    subtitle: 'Más de 16 años creando diseño gráfico, invitaciones y artículos sublimados.',
    image: '/assets/aistudio/image_e9dc7e0b.png',
    imageAlt: 'Logotipo oficial de Rorografo sobre fondo azul cobalto',
    year: '16+ años',
    scope: 'Estudio independiente',
    summary:
      'Trabajo directo con cada cliente para desarrollar soluciones visuales claras, funcionales y hechas con atención al detalle — desde la identidad de una marca hasta invitaciones y piezas personalizadas.',
    deliverables: [
      'Atención personalizada directa con el diseñador',
      'Diseño gráfico, invitaciones y sublimación en un solo lugar',
      'Entregas locales y coordinación remota con envíos a todo México',
    ],
  },
  trayectoria: {
    id: 'trayectoria-alcance',
    category: 'diseno',
    categoryLabel: 'Alcance',
    title: '16+ años de experiencia · Local y a distancia',
    subtitle: 'Proyectos digitales para cualquier ciudad y envíos de material impreso y sublimado.',
    image: '/src/assets/images/branding_packaging_promo_1796689602063.jpg',
    imageAlt: 'Muestra de identidad corporativa y empaque promocional diseñado por Rorografo',
    year: 'Cobertura nacional',
    scope: 'Remoto y local',
    summary:
      'Si necesitas un logotipo, identidad corporativa o invitaciones digitales, trabajamos 100% en línea con revisiones claras. Para artículos sublimados o papelería impresa, coordinamos producción y envío seguro hasta tu ciudad.',
    deliverables: [
      'Brief inicial y cotización transparente por WhatsApp o correo',
      'Revisiones puntuales antes de producir o entregar archivos finales',
      'Archivos listos para imprenta y digital, o envío de producto terminado',
    ],
  },
  cotizar: {
    id: 'cotizar-proyecto',
    category: 'sublimacion',
    categoryLabel: 'Cotización directa',
    title: 'Cuéntanos tu idea y le damos forma',
    subtitle: 'Desde una pieza personalizada hasta la identidad completa de tu negocio.',
    image: '/src/assets/images/invitations_celebration_set_1796689605029.jpg',
    imageAlt: 'Muestra de invitaciones impresas y formato digital en móvil',
    year: 'Respuesta rápida',
    scope: 'WhatsApp y correo',
    summary:
      'Ya sea que tengas una referencia clara o solo una idea inicial, te orientamos en materiales, formatos y tiempos de entrega para que tu proyecto quede exactamente como lo imaginas.',
    deliverables: [
      'WhatsApp directo: +52 449 117 0043',
      'Correo de cotizaciones: rorografo@gmail.com',
      'Cotizador interactivo integrado al final de la página',
    ],
  },
};

export const CHAPTERS = [
  { number: 1, id: 'diseno', label: 'Diseño' },
  { number: 2, id: 'invitaciones', label: 'Invitaciones' },
  { number: 3, id: 'sublimacion', label: 'Sublimación' },
  { number: 4, id: 'proceso', label: 'Proceso' },
  { number: 5, id: 'contacto', label: 'Contacto' },
  { number: 6, id: 'cotizar', label: 'Cotizar' },
] as const;

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'identidad-corporativa',
    category: 'diseno',
    categoryLabel: 'Diseño',
    title: 'Identidad corporativa y papelería',
    subtitle: 'Logotipo, tarjetas de presentación, hojas membretadas y trípticos.',
    image: '/src/assets/images/branding_identity_stationery_1796689600887.jpg',
    imageAlt:
      'Papelería corporativa diseñada a medida con logotipo, tarjetas de presentación y tríptico promocional sobre mesa de madera clara',
    year: 'Identidad visual',
    scope: 'Marca e impresos',
    summary:
      'Sistemas gráficos pensados para que tu negocio se reconozca al instante, tanto en medios digitales como en piezas impresas de uso diario.',
    deliverables: [
      'Diseño de logotipo en formatos vectoriales editables y web',
      'Paleta cromática y lineamientos de uso de marca',
      'Tarjetas de presentación, papelería y trípticos listos para imprenta',
    ],
  },
  {
    id: 'material-promocional',
    category: 'diseno',
    categoryLabel: 'Diseño',
    title: 'Empaque y material promocional',
    subtitle: 'Banners, volantes, etiquetas y piezas para posicionamiento de marca.',
    image: '/src/assets/images/branding_packaging_promo_1796689602063.jpg',
    imageAlt:
      'Colección de empaque, bolsa impresa, folletos y calcomanías promocionales sobre superficie de piedra clara',
    year: 'Promocional',
    scope: 'Comunicación comercial',
    summary:
      'Piezas visuales coherentes para lanzamientos, puntos de venta y campañas comerciales que ayudan a presentar tus productos con claridad y oficio.',
    deliverables: [
      'Diseño de empaques, bolsas, etiquetas y calcomanías',
      'Banners para redes sociales, anuncios y gran formato',
      'Archivos finales con preparación de color y cortes de impresión',
    ],
  },
  {
    id: 'invitaciones-boda',
    category: 'invitaciones',
    categoryLabel: 'Invitaciones',
    title: 'Invitaciones de boda y aniversario',
    subtitle: 'Papelería fina a medida con sobres, tarjetas de confirmación y sellos.',
    image: '/src/assets/images/invitations_wedding_suite_1796689601656.jpg',
    imageAlt:
      'Juego de invitaciones de boda en papel de algodón texturizado con sobre verde olivo, sello de lacre y tarjeta RSVP',
    year: 'Celebraciones',
    scope: 'Impresión y diseño editorial',
    summary:
      'Cada invitación se diseña desde cero para reflejar el tono de tu celebración, cuidando tipografía, composición, acabados y lectura.',
    deliverables: [
      'Diseño personalizado de invitación principal y tarjeta de detalles',
      'Tarjeta RSVP, mapa o pase de acceso coordinado',
      'Versión lista para impresión fina y respaldo digital',
    ],
  },
  {
    id: 'invitaciones-eventos',
    category: 'invitaciones',
    categoryLabel: 'Invitaciones',
    title: 'Graduaciones, fiestas y formato digital',
    subtitle: 'Ediciones impresas y versiones digitales listas para compartir por WhatsApp.',
    image: '/src/assets/images/invitations_celebration_set_1796689605029.jpg',
    imageAlt:
      'Invitaciones impresas para graduación y eventos especiales junto a su versión digital en teléfono móvil',
    year: 'Toda ocasión',
    scope: 'Impreso y digital',
    summary:
      'Soluciones versátiles para graduaciones, XV años, cumpleaños, bautizos y aniversarios, disponibles en formato impreso o digital sin importar tu ciudad.',
    deliverables: [
      'Invitación impresa a medida con sobres y acabados coordinados',
      'Versión digital optimizada para envío inmediato por WhatsApp',
      'Ajustes incluidos hasta aprobar cada dato y detalle visual',
    ],
  },
  {
    id: 'sublimacion-tazas-termos',
    category: 'sublimacion',
    categoryLabel: 'Sublimación',
    title: 'Tazas y termos personalizados',
    subtitle: 'Gráficos de alta definición para regalos, eventos y kits empresariales.',
    image: '/src/assets/images/sublimation_mugs_thermos_1796689604639.jpg',
    imageAlt:
      'Tazas de cerámica y termos térmicos sublimados con diseños botánicos y geométricos a todo color sobre madera clara',
    year: 'Sublimación',
    scope: 'Personalización y mayoreo',
    summary:
      'Combinamos diseño gráfico profesional con sublimación nítida y duradera para producir piezas memorables desde una unidad o en volumen corporativo.',
    deliverables: [
      'Tazas de cerámica blanca, mágicas y con interior de color',
      'Termos de acero inoxidable personalizados con nombre o logotipo',
      'Desarrollo de arte gráfico incluido o adaptación de tu diseño',
    ],
  },
  {
    id: 'sublimacion-playeras-placas',
    category: 'sublimacion',
    categoryLabel: 'Sublimación',
    title: 'Playeras, placas de aluminio, azulejos y llaveros',
    subtitle: 'Artículos duraderos para uso personal, recuerdos o identidad de empresa.',
    image: '/src/assets/images/sublimation_apparel_plates_1796689605015.jpg',
    imageAlt:
      'Playera blanca con gráfico a color, placa de aluminio fotográfica, azulejo decorativo y llavero personalizado por sublimación',
    year: 'Artículos especiales',
    scope: 'Regalos y empresa',
    summary:
      'Transformamos ilustraciones, fotografías o logotipos en prendas y objetos con acabado brillante y colores firmes listos para entregar o enviar.',
    deliverables: [
      'Playeras sublimadas para eventos, equipos y marca propia',
      'Placas de aluminio y azulejos decorativos con acabado fotográfico',
      'Llaveros y recuerdos personalizados para eventos y negocios',
    ],
  },
];

export const DESIGN_SERVICE_CARDS: ShowcaseProject[] = [
  {
    id: 'srv-logotipos',
    category: 'diseno',
    categoryLabel: 'Diseño',
    title: 'Logotipos e identidad visual',
    subtitle: 'Creación y rediseño de marcas con archivos listos para digital e imprenta.',
    image: '/src/assets/images/ref_logo_identity_grid_1796691917192.jpg',
    imageAlt: 'Manual de marca, guía Pantone y tarjetas con logotipo sobre escritorio claro',
    year: 'Identidad',
    scope: 'Logotipo y guía visual',
    summary:
      'Diseñamos logotipos memorables y versátiles, listos para funcionar en redes sociales, empaques, papelería y productos sublimados.',
    deliverables: [
      'Propuestas de logotipo y rondas de ajuste incluidas',
      'Archivos editables vectoriales (SVG, PDF, AI) y PNG en alta resolución',
      'Definición de colores y tipografías base de tu marca',
    ],
  },
  {
    id: 'srv-imagen-corporativa',
    category: 'diseno',
    categoryLabel: 'Diseño',
    title: 'Imagen corporativa',
    subtitle: 'Tarjetas de presentación, papelería, firmas digitales y aplicaciones de marca.',
    image: '/src/assets/images/branding_identity_stationery_1796689600887.jpg',
    imageAlt: 'Juego de papelería corporativa y tarjetas de presentación impresas',
    year: 'Corporativo',
    scope: 'Papelería y presencia',
    summary:
      'Unificamos la imagen de tu negocio para que cada tarjeta, hoja membretada, cotización o presentación transmita profesionalismo.',
    deliverables: [
      'Tarjetas de presentación listas para imprenta',
      'Hojas membretadas, sobres y carpetas corporativas',
      'Portadas y avatares coordinados para redes sociales',
    ],
  },
  {
    id: 'srv-material-promocional',
    category: 'diseno',
    categoryLabel: 'Diseño',
    title: 'Material promocional',
    subtitle: 'Trípticos, volantes, catálogos, menús, etiquetas y piezas comerciales.',
    image: '/src/assets/images/branding_packaging_promo_1796689602063.jpg',
    imageAlt: 'Bolsa impresa, caja de empaque, folletos y calcomanías de marca',
    year: 'Impresos',
    scope: 'Ventas y promoción',
    summary:
      'Piezas editoriales y comerciales diseñadas para explicar claramente lo que vendes y destacar frente a tu competencia.',
    deliverables: [
      'Trípticos, dípticos, volantes y menús a medida',
      'Etiquetas, stickers y gráficos para empaque',
      'Preprensa profesional lista para impresión sin sorpresas',
    ],
  },
  {
    id: 'srv-banners-graficos',
    category: 'diseno',
    categoryLabel: 'Diseño',
    title: 'Banners y gráficos',
    subtitle: 'Piezas para redes sociales, anuncios digitales, lonas y puntos de venta.',
    image: '/src/assets/images/ref_banners_promotional_1796691918846.jpg',
    imageAlt: 'Carteles promocionales, tríptico y banner digital para campaña mostrados en tableta',
    year: 'Campañas',
    scope: 'Digital y gran formato',
    summary:
      'Gráficos claros y de alto impacto visual para promocionar lanzamientos, eventos, negocios locales o campañas en línea.',
    deliverables: [
      'Banners para Instagram, Facebook y WhatsApp Business',
      'Lonas, pendones y carteles en alta resolución',
      'Adaptación de formatos horizontales, cuadrados y verticales',
    ],
  },
];

export const INVITATION_SERVICE_CARDS: ShowcaseProject[] = [
  {
    id: 'srv-bodas-aniversarios',
    category: 'invitaciones',
    categoryLabel: 'Invitaciones',
    title: 'Bodas y aniversarios',
    subtitle: 'Papelería clásica, minimalista o contemporánea adaptada a tu celebración.',
    image: '/src/assets/images/invitations_wedding_suite_1796689601656.jpg',
    imageAlt: 'Invitaciones de boda en papel fino de algodón con sobre verde olivo y lacre',
    year: 'Bodas',
    scope: 'Suite completa',
    summary:
      'Diseñamos cada detalle de tu invitación de boda o aniversario para que armonice con los colores, estilo y lugar del evento.',
    deliverables: [
      'Invitación principal, tarjeta de itinerario y pase de invitados',
      'Sugerencia de papeles finos, sobres y acabados especiales',
      'Versión digital coordinada para invitados fuera de la ciudad',
    ],
  },
  {
    id: 'srv-graduaciones',
    category: 'invitaciones',
    categoryLabel: 'Invitaciones',
    title: 'Graduaciones y eventos',
    subtitle: 'Invitaciones, pases y programas diseñados para destacar la ocasión.',
    image: '/src/assets/images/invitations_celebration_set_1796689605029.jpg',
    imageAlt: 'Invitaciones de graduación en tonos esmeralda y dorado con versión digital',
    year: 'Académico',
    scope: 'Eventos formales',
    summary:
      'Invitaciones elegantes para ceremonias de graduación, cenas de generación, reconocimientos y eventos institucionales.',
    deliverables: [
      'Diseño personalizado individual o por generación completa',
      'Boletos de acceso, programas y agradecimientos',
      'Opciones impresas con acabados y archivo digital',
    ],
  },
  {
    id: 'srv-fiestas-familiares',
    category: 'invitaciones',
    categoryLabel: 'Invitaciones',
    title: 'Fiestas y celebraciones familiares',
    subtitle: 'XV años, bautizos, cumpleaños, baby showers y reuniones especiales.',
    image: '/src/assets/images/ref_birthday_party_invite_1796691918450.jpg',
    imageAlt: 'Colección de invitaciones para XV años, cumpleaños, aniversario y baby shower',
    year: 'Celebraciones',
    scope: 'Temática a medida',
    summary:
      'Desde XV años y bautizos hasta fiestas temáticas y cumpleaños: creamos invitaciones originales hechas a la medida de tu festejo.',
    deliverables: [
      'Ilustración y composición personalizada según tu tema',
      'Sobres, etiquetas de recuerdo y tarjetas de mesa coordinadas',
      'Revisión completa de textos, fechas y ubicación antes de entregar',
    ],
  },
  {
    id: 'srv-formato-digital',
    category: 'invitaciones',
    categoryLabel: 'Invitaciones',
    title: 'Formato impreso y digital',
    subtitle: 'Entrega digital lista para compartir por WhatsApp o producción física con envío.',
    image: '/src/assets/images/ref_digital_whatsapp_invite_1796691920332.jpg',
    imageAlt: 'Invitación digital en teléfono móvil junto a su edición impresa sobre lino claro',
    year: 'Flexible',
    scope: 'WhatsApp e imprenta',
    summary:
      'Elige formato digital listo para enviar desde cualquier ciudad o combínalo con invitaciones impresas entregadas directamente en tu evento.',
    deliverables: [
      'Imagen vertical en alta nitidez diseñada para pantalla móvil',
      'PDF interactivo o versión preparada para impresión local',
      'Entrega rápida a distancia sin importar en qué estado te encuentres',
    ],
  },
];

export const SUBLIMATION_SERVICE_CARDS: ShowcaseProject[] = [
  {
    id: 'srv-tazas-termos',
    category: 'sublimacion',
    categoryLabel: 'Sublimación',
    title: 'Tazas y termos',
    subtitle: 'Impresión a todo color para regalos, recuerdos o kits de empresa.',
    image: '/src/assets/images/sublimation_mugs_thermos_1796689604639.jpg',
    imageAlt: 'Tazas de cerámica y termos sublimados con diseños a todo color sobre madera clara',
    year: 'Bebidas',
    scope: 'Regalo y corporativo',
    summary:
      'Tazas y termos personalizados con colores intensos y duraderos — ideales para regalos especiales, eventos o kits de bienvenida empresarial.',
    deliverables: [
      'Tazas de cerámica blanca, mágicas y de color interior',
      'Termos de acero inoxidable con diseño envolvente o logotipo',
      'Pedidos desde 1 pieza hasta lotes para empresas y eventos',
    ],
  },
  {
    id: 'srv-playeras',
    category: 'sublimacion',
    categoryLabel: 'Sublimación',
    title: 'Playeras personalizadas',
    subtitle: 'Diseños originales para eventos, equipos de trabajo y marcas independientes.',
    image: '/src/assets/images/ref_sublimated_tshirts_1796691920540.jpg',
    imageAlt: 'Tres playeras dobladas con gráficos sublimados a todo color sobre mesa de madera',
    year: 'Textil',
    scope: 'Eventos y marca',
    summary:
      'Estampado nítido integrado en la tela que no se cuartea ni se despinta, con diseño gráfico a la medida de tu equipo o festejo.',
    deliverables: [
      'Playeras en diversas tallas para adulto y niño',
      'Desarrollo de arte gráfico personalizado incluido',
      'Ideal para negocios, viajes familiares, carreras y eventos',
    ],
  },
  {
    id: 'srv-placas-azulejos',
    category: 'sublimacion',
    categoryLabel: 'Sublimación',
    title: 'Placas de aluminio y azulejos',
    subtitle: 'Acabado nítido y resistente para reconocimientos, fotografías y decoración.',
    image: '/src/assets/images/sublimation_apparel_plates_1796689605015.jpg',
    imageAlt: 'Placa de aluminio fotográfica y azulejo decorativo sublimado con acabado brillante',
    year: 'Acabado fino',
    scope: 'Fotografía y reconocimientos',
    summary:
      'Reproducción fotográfica y gráfica con brillo excepcional sobre placas de aluminio y azulejos cerámicos de alta durabilidad.',
    deliverables: [
      'Placas de aluminio para reconocimientos, señalética o fotografías',
      'Azulejos decorativos para recuerdos, retratos y regalos',
      'Ajuste profesional de color y nitidez antes de sublimar',
    ],
  },
  {
    id: 'srv-llaveros-otros',
    category: 'sublimacion',
    categoryLabel: 'Sublimación',
    title: 'Llaveros y otros sublimables',
    subtitle: 'Artículos a medida desde piezas individuales hasta pedidos por volumen.',
    image: '/src/assets/images/ref_keychains_aluminum_tiles_1796691920247.jpg',
    imageAlt: 'Llaveros metálicos y acrílicos personalizados junto a azulejos y placas sublimadas',
    year: 'Promocionales',
    scope: 'Recuerdos y mayoreo',
    summary:
      'Llaveros, porta vasos y artículos promocionales pensados para dejar una impresión duradera en bodas, graduaciones, ferias o entregas corporativas.',
    deliverables: [
      'Llaveros metálicos, acrílicos y en MDF sublimables',
      'Personalización con nombres, logotipos o diseños conmemorativos',
      'Cotización flexible para pedidos individuales o por volumen',
    ],
  },
];

export const WORKFLOW_STEPS: WorkflowStepItem[] = [
  {
    number: '01',
    title: 'Cuéntanos tu idea',
    detail:
      'Compártenos qué necesitas por WhatsApp o correo: servicio, cantidad aproximada y fecha objetivo.',
  },
  {
    number: '02',
    title: 'Propuesta y cotización clara',
    detail:
      'Definimos alcance, tiempos de entrega y costo exacto antes de iniciar el proyecto.',
  },
  {
    number: '03',
    title: 'Diseño y revisión al detalle',
    detail:
      'Trabajamos tu propuesta visual y ajustamos cada detalle hasta que quede lista para aprobar.',
  },
  {
    number: '04',
    title: 'Entrega digital o envío',
    detail:
      'Recibe archivos finales desde cualquier lugar o tus artículos impresos y sublimados con envío nacional.',
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '+52 449 117 0043',
    href: `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
      'Hola Rorografo, me gustaría solicitar una cotización para un proyecto.'
    )}`,
    external: true,
    copyValue: '+52 449 117 0043',
  },
  {
    id: 'correo',
    label: 'Correo',
    value: 'rorografo@gmail.com',
    href: 'mailto:rorografo@gmail.com?subject=Cotizaci%C3%B3n%20de%20proyecto',
    external: false,
    copyValue: 'rorografo@gmail.com',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: '@rorografo',
    href: 'https://www.instagram.com/rorografo',
    external: true,
    copyValue: '@rorografo',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    value: 'rorografo',
    href: 'https://www.facebook.com/rorografo',
    external: true,
    copyValue: 'rorografo',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    value: '@rorografo',
    href: 'https://www.tiktok.com/@rorografo',
    external: true,
    copyValue: '@rorografo',
  },
];

export const QUOTE_OPTIONS: Record<ServiceCategory, { label: string; items: string[] }> = {
  diseno: {
    label: 'Diseño',
    items: [
      'Logotipo',
      'Imagen corporativa',
      'Tarjetas de presentación',
      'Tríptico o folleto',
      'Banner o material promocional',
    ],
  },
  invitaciones: {
    label: 'Invitaciones',
    items: [
      'Boda',
      'Aniversario',
      'Graduación',
      'Fiesta o cumpleaños',
      'Formato digital',
    ],
  },
  sublimacion: {
    label: 'Sublimación',
    items: [
      'Tazas',
      'Termos',
      'Playeras',
      'Placas de aluminio',
      'Azulejos',
      'Llaveros',
    ],
  },
};
