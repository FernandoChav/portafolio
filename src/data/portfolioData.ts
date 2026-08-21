import type { PortfolioData } from '../types/portfolio';

export const portfolioData: PortfolioData = {
  hero: {
    name: 'Fernando Patricio Chávez Briceño',
    role: 'Desarrollador Full Stack · Creación de Software & Plataformas Web',
    degree: 'Ingeniero Civil en Computación e Informática',
    narrativeIntro: 'Transformo procesos complejos o manuales en plataformas digitales simples, rápidas y fáciles de usar. Me enfoco en construir sistemas sólidos por dentro y fluidos por fuera.',
    availabilityStatus: 'Disponible para liderar proyectos digitales & desarrollo de software',
    ctaPrimary: 'Ver mis proyectos',
    ctaSecondary: 'Iniciar conversación',
  },
  about: {
    title: 'Hacer lo complejo, simple.',
    narrativeParagraphs: [
      'Mi trabajo consiste en entender el problema real del negocio antes de escribir una sola línea de código. No construyo soluciones a medias ni agrego complejidad innecesaria.',
      'Combino la visión técnica de la ingeniería con la practicidad que necesitan las personas día a día: aplicaciones que cargan rápido, no se caen y le ahorran tiempo valioso a los equipos.'
    ],
    metrics: [
      {
        value: 'Sistemas Potentes',
        label: '.NET 9 & C#',
        description: 'Plataformas seguras diseñadas para no fallar jamás.',
      },
      {
        value: 'Trazabilidad Real',
        label: 'Minería & Comercio',
        description: 'Automatización de procesos críticos de inventario y reservas.',
      },
      {
        value: '100% Claridad',
        label: 'Enfoque Práctico',
        description: 'Entiendo tu negocio primero, luego construyo el software.',
      },
    ],
    philosophyPoints: [
      {
        title: '🎯 Entender Antes de Programar',
        description: 'Escucho la necesidad real del cliente para crear una solución exacta, útil y sin rodeos.'
      },
      {
        title: '⚡ Sistemas Rápidos y Seguros',
        description: 'Diseño motores digitales en .NET y PostgreSQL que soportan el crecimiento del proyecto sin perder velocidad.'
      },
      {
        title: '🛠️ Impacto Directo en las Personas',
        description: 'Elimino tareas manuales repetitivas para que los equipos trabajen mejor y tomen decisiones informadas.'
      }
    ]
  },
  projects: [
    {
      id: 'enaex-rio-loa',
      title: 'Control Dinámico de Inventario en Polvorines',
      subtitle: 'Enaex Planta Río Loa | Seguimiento de ocupación en tiempo real para minería',
      category: 'Sistemas Industriales & Data',
      featured: true,
      storyChallenge: 'En la planta se registraba el almacenamiento de explosivos de forma manual en papel y planillas. Esto volvía lenta la operación y dificultaba cumplir a tiempo las exigencias normativas.',
      storySolution: 'Creé un sistema inteligente que calcula automáticamente la ocupación por espacio (m²) y controla el stock de detonadores. Además, conecté los datos a tableros visuales en Power BI para que la gerencia tome decisiones en segundos directamente en terreno.',
      impact: 'Cero papeleo manual, control normativo al 100% y decisiones operativas en tiempo real.',
      techStack: ['Python', 'Power BI', 'SQL', 'Automatización'],
      metricsHighlight: 'Control 100% Real Time'
    },
    {
      id: 'banguelia-salon',
      title: 'Plataforma de Agendamiento y Ventas',
      subtitle: 'Banguelia Hair Salon | Sistema web con reservas por horarios, POS y finanzas',
      category: 'Fullstack & E-commerce',
      featured: true,
      storyChallenge: 'La agenda en cuaderno limitaba las citas disponibles, no permitía vender productos por internet ni llevar un control claro del flujo de dinero diario.',
      storySolution: 'Lideré el desarrollo de una plataforma web completa. Diseñé un motor de reservas online por horarios configurables, integré la venta de productos e implementé un panel administrativo para controlar inventario y caja diaria.',
      impact: 'Más clientes reservando 24/7, ventas unificadas y control financiero total.',
      techStack: ['.NET Core', 'C#', 'PostgreSQL', 'React', 'Git'],
      metricsHighlight: 'Reservas 24/7 + POS'
    },
    {
      id: 'ecommerce-enterprise',
      title: 'Ecommerce Enterprise & Pagos Seguros',
      subtitle: 'Plataforma de compras con pasarela Stripe y respuestas ultrarrápidas',
      category: 'Arquitectura Web & Pagos',
      featured: true,
      storyChallenge: 'Procesar pagos reales con tarjeta de forma ultra segura y garantizar que la página no se vuelva lenta cuando muchas personas buscan productos al mismo tiempo.',
      storySolution: 'Diseñé un motor interno robusto en .NET 9. Integré la pasarela de cobros Stripe con encriptación avanzada y sumé un sistema de memoria rápida (Redis) para que el catálogo cargue de inmediato.',
      impact: 'Pagos 100% protegidos y respuestas instantáneas en las búsquedas.',
      techStack: ['.NET 9', 'C#', 'Clean Architecture', 'Redis', 'PostgreSQL', 'Stripe API', 'JWT'],
      metricsHighlight: 'Pagos Stripe + Caché'
    },
    {
      id: 'tienda-ucn',
      title: 'TiendaUCN & Servicios Universitarios',
      subtitle: 'Plataforma de comercio universitario seguro con autenticación institucional',
      category: 'Servicios Web & Plataformas',
      featured: false,
      storyChallenge: 'Crear un espacio digital confiable para que los estudiantes vendan servicios e insumos de forma segura dentro de la comunidad universitaria.',
      storySolution: 'Desarrollé la aplicación web validando la identidad de cada usuario con su correo institucional (.NET Identity). Conecté servicios independientes para gestionar imágenes e insumos sin saturar el sistema.',
      impact: 'Comunidad universitaria verificada y comercio interno sin fricciones.',
      techStack: ['.NET Core', 'React', '.NET Identity', 'Microservicios', 'Postman'],
      metricsHighlight: 'Identidad Verificada'
    }
  ],
  skills: [
    {
      id: 'backend-engineering',
      categoryName: 'Motores Internos & Lógica de Negocio',
      iconName: 'Server',
      narrative: 'La estructura invisible que hace que las aplicaciones funcionen rápido, seguras y sin caídas.',
      skills: ['.NET Core / .NET 9', 'C#', 'Arquitectura Limpia', 'APIs RESTful', 'Entity Framework', 'Seguridad JWT']
    },
    {
      id: 'databases-caching',
      categoryName: 'Bases de Datos & Velocidad',
      iconName: 'Database',
      narrative: 'Organización de información y almacenamiento súper rápido para responder en milisegundos.',
      skills: ['PostgreSQL', 'Supabase', 'Redis (Memoria Rápida)', 'SQL Server', 'Modelado de Datos']
    },
    {
      id: 'fullstack-frontend',
      categoryName: 'Pantallas Web & Experiencia de Usuario',
      iconName: 'Layout',
      narrative: 'Interfaces modernas, limpias y agradables donde las personas interactúan sin complicaciones.',
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Pasarela Stripe']
    },
    {
      id: 'data-devops',
      categoryName: 'Analítica, Flujos & Herramientas',
      iconName: 'Workflow',
      narrative: 'Conexión de datos operativos con tableros ejecutivos y control de versiones profesional.',
      skills: ['Python Data Pipelines', 'Power BI Dashboards', 'Git', 'Microservicios', 'Postman']
    }
  ],
  contact: {
    title: '¿Conversamos sobre tu próximo proyecto?',
    narrative: 'Si necesitas digitalizar un proceso, construir una plataforma web o mejorar tus sistemas digitales, escríbeme y lo resolvemos juntos.',
    email: 'fernandochavezdev@gmail.com',
    location: 'Chile — Disponible para trabajo remoto & presencial',
    socialLinks: [
      {
        platform: 'LinkedIn',
        label: 'Fernando Patricio Chávez Briceño',
        url: 'https://www.linkedin.com/in/fernando-patricio-ch%C3%A1vez-brice%C3%B1o-54669b284/',
        icon: 'Linkedin'
      },
      {
        platform: 'GitHub',
        label: 'github.com/FernandoChav',
        url: 'https://github.com/FernandoChav',
        icon: 'Github'
      },
      {
        platform: 'Email Directo',
        label: 'fernandochavezdev@gmail.com',
        url: 'mailto:fernandochavezdev@gmail.com',
        icon: 'Mail'
      }
    ]
  }
};
