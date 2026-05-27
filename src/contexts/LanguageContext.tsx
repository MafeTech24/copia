import React, { createContext, useContext, useState, ReactNode } from "react";

type Lang = "es" | "en";

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Lang, string>> = {
  // Navbar
  "nav.home": { es: "Inicio", en: "Home" },
  "nav.services": { es: "Servicios", en: "Services" },
  "nav.projects": { es: "Proyectos", en: "Projects" },
  "nav.process": { es: "Proceso", en: "Process" },
  "nav.about": { es: "Sobre MafeTech", en: "About MafeTech" },
  "nav.contact": { es: "Contacto", en: "Contact" },

  // Hero (DO NOT MODIFY - EXACTLY AS APPROVED)
  "hero.label": { es: "AUTOMATIZACIÓN · WEBS A MEDIDA · MÁS VENTAS · MENOS TAREAS MANUALES · PROCESOS DIGITALES · INTEGRACIÓN DE SISTEMAS · PRESENCIA ONLINE ·", en: "AUTOMATION · CUSTOM WEBSITES · MORE SALES · FEWER MANUAL TASKS · DIGITAL PROCESSES · SYSTEMS INTEGRATION · ONLINE PRESENCE ·" },
  "hero.title": { es: "Tu negocio más ordenado, más visible y con menos tareas manuales", en: "Your business more organized, more visible and with fewer manual tasks" },
  "hero.subtitle": {
    es: "Desarrollo sitios web, presencia online y automatizaciones inteligentes para emprendedores, comercios y pymes que quieren captar más clientes, responder mejor y ahorrar tiempo en procesos repetitivos.",
    en: "I build websites, online presence and intelligent automations for entrepreneurs, shops and SMBs that want to attract more clients, respond faster and save time on repetitive tasks.",
  },
  "hero.cta1": { es: "Agendar diagnóstico gratuito", en: "Schedule free diagnosis" },
  "hero.cta2": { es: "Ver proyectos realizados", en: "View completed projects" },

  // Problems Section
  "problems.title": { es: "Si te pasa algo de esto, puedo ayudarte", en: "If you experience any of this, I can help" },

  "problems.p1": { es: "Tu negocio no tiene una web profesional.", en: "Your business doesn't have a professional website." },
  "problems.p2": { es: "Dependés solo de Instagram o WhatsApp para mostrar lo que hacés.", en: "You rely only on Instagram or WhatsApp to show what you do." },
  "problems.p3": { es: "Recibís consultas desordenadas y perdés seguimiento.", en: "You receive messy inquiries and lose track of them." },
  "problems.p4": { es: "Respondés siempre las mismas preguntas manualmente.", en: "You manually answer the same questions over and over." },
  "problems.p5": { es: "Tenés productos o servicios, pero no una presentación clara online.", en: "You have products or services, but no clear presentation online." },
  "problems.p6": { es: "Usás planillas, formularios, emails y WhatsApp sin conexión entre sí.", en: "You use spreadsheets, forms, emails, and WhatsApp with no connection between them." },
  "problems.p7": { es: "Querés automatizar tareas, pero no sabés por dónde empezar.", en: "You want to automate tasks, but don't know where to start." },
  "problems.p8": { es: "Necesitás una solución digital simple, útil y escalable.", en: "You need a simple, useful, and scalable digital solution." },

  "problems.intro": {
    es: "Muchos negocios ya tienen clientes, productos o servicios valiosos, pero pierden oportunidades porque su presencia online no es clara o porque sus procesos dependen demasiado de tareas manuales.",
    en: "Many businesses already have valuable clients, products, or services, but lose opportunities because their online presence isn't clear or their processes rely too much on manual tasks.",
  },
  // Value Proposition / Qué puedo hacer por tu negocio (5 Services)
  "value.title": { es: "Qué puedo hacer por tu negocio", en: "What I can do for your business" },
  "value.intro": {
    es: "Ayudo a emprendedores, comercios, profesionales y pymes a mejorar su presencia online y simplificar su forma de trabajar. Puedo crear desde una página web profesional hasta automatizaciones que conecten formularios, WhatsApp, emails, planillas, bases de datos o herramientas de gestión.",
    en: "I help entrepreneurs, businesses, professionals, and SMBs improve their online presence and simplify their work. I can build anything from a professional website to automations connecting forms, WhatsApp, emails, spreadsheets, databases, or management tools.",
  },
  "value.intro2": {
    es: "La idea no es sumar tecnología porque sí, sino construir soluciones útiles que te ayuden a vender mejor, responder más rápido y organizar tu negocio.",
    en: "The goal is not to add technology for its own sake, but to build useful solutions that help you sell better, respond faster, and organize your business.",
  },

  "value.card1.category": { es: "PRESENCIA ONLINE", en: "ONLINE PRESENCE" },
  "value.card1.title": { es: "Sitios web profesionales", en: "Professional websites" },
  "value.card1.desc": {
    es: "Diseño y desarrollo páginas web modernas, claras y adaptadas to tu negocio, para que puedas mostrar tus servicios, generar confianza y recibir consultas de potenciales clientes.",
    en: "I design and develop modern, clear websites tailored to your business, so you can display your services, build trust, and receive inquiries from potential clients.",
  },
  "value.card1.ideal": {
    es: "Negocios que todavía no tienen web.|Profesionales que quieren mostrar sus servicios.|Marcas que necesitan verse más confiables.|Emprendimientos que quieren dejar de depender solo de redes sociales.",
    en: "Businesses without a website yet.|Professionals wanting to showcase their services.|Brands needing to build trust.|Startups wanting to stop relying solely on social media.",
  },

  "value.card2.category": { es: "CAPTACIÓN DE CLIENTES", en: "CLIENT ACQUISITION" },
  "value.card2.title": { es: "Landing pages para captar consultas", en: "Landing pages for inquiries" },
  "value.card2.desc": {
    es: "Creo páginas enfocadas en presentar una oferta, producto o servicio de forma clara, con llamadas a la acción y conexión directa a WhatsApp, formularios o email.",
    en: "I create pages focused on presenting an offer, product, or service clearly, with calls to action and direct connections to WhatsApp, forms, or email.",
  },
  "value.card2.ideal": {
    es: "Campañas de publicidad.|Servicios profesionales.|Lanzamientos.|Promociones.|Captación de consultas.",
    en: "Ad campaigns.|Professional services.|Launches.|Promotions.|Attracting inquiries.",
  },

  "value.card3.category": { es: "CATÁLOGOS Y TIENDAS", en: "CATALOGS & STORES" },
  "value.card3.title": { es: "Catálogos y tiendas online simples", en: "Simple online catalogs & shops" },
  "value.card3.desc": {
    es: "Desarrollo catálogos digitales y e-commerce iniciales para mostrar productos, organizar categorías y facilitar pedidos por WhatsApp o medios digitales.",
    en: "I build digital catalogs and simple e-commerce sites to display products, organize categories, and facilitate orders through WhatsApp or digital channels.",
  },
  "value.card3.ideal": {
    es: "Almacenes.|Tiendas locales.|Marcas de indumentaria.|Emprendimientos de productos.|Comercios que quieren empezar a vender online.",
    en: "Local groceries.|Local shops.|Clothing brands.|Product-based businesses.|Retailers starting to sell online.",
  },

  "value.card4.category": { es: "AUTOMATIZACIÓN", en: "AUTOMATION" },
  "value.card4.title": { es: "Automatizaciones para ahorrar tiempo", en: "Time-saving automations" },
  "value.card4.desc": {
    es: "Automatizo tareas repetitivas para que la información no dependa de copiar y pegar datos manualmente entre herramientas.",
    en: "I automate repetitive tasks so your information doesn't depend on copying and pasting data manually between tools.",
  },
  "value.card4.ideal": {
    es: "Formularios que se guardan solos en planillas.|Consultas que llegan ordenadas por email o WhatsApp.|Alertas automáticas.|Seguimiento de leads.|Registro de pedidos.|Clasificación de contactos.|Respuestas o derivaciones automáticas.",
    en: "Forms saving automatically to spreadsheets.|Inquiries arriving organized by email or WhatsApp.|Automatic alerts.|Lead tracking.|Order logging.|Contact classification.|Automatic replies or routing.",
  },

  "value.card5.category": { es: "IA APLICADA", en: "APPLIED AI" },
  "value.card5.title": { es: "IA aplicada a procesos", en: "AI applied to processes" },
  "value.card5.desc": {
    es: "Integro inteligencia artificial cuando realmente aporta valor: para analizar información, clasificar mensajes, procesar documentos o asistir tareas internas.",
    en: "I integrate artificial intelligence when it truly adds value: to analyze information, classify messages, process documents, or assist with internal tasks.",
  },
  "value.card5.ideal": {
    es: "Análisis de consultas.|Clasificación de leads.|Extracción de datos desde documentos.|Generación de respuestas base.|Organización automática de información.",
    en: "Inquiry analysis.|Lead classification.|Data extraction from documents.|Generating boilerplate drafts.|Automatic information sorting.",
  },

  // No Tech Required Section
  "notech.title": { es: "No necesitás saber de tecnología", en: "You don't need to be tech-savvy" },
  "notech.desc": {
    es: "No necesitás saber qué herramienta usar, cómo conectar sistemas o qué tecnología conviene. Mi trabajo es entender cómo funciona tu negocio, detectar qué necesitás mejorar y proponerte una solución clara, realista y útil.",
    en: "You don't need to know which tool to use, how to connect systems, or which technology is best. My job is to understand how your business works, identify areas of improvement, and propose a clear, realistic, and useful solution.",
  },
  "notech.sub": {
    es: "Puede ser una web, una landing page, un catálogo, una automatización o una combinación de todo eso.",
    en: "It could be a website, a landing page, a catalog, an automation, or a combination of all of them.",
  },
  "notech.b1": { es: "Diagnóstico claro", en: "Clear diagnosis" },
  "notech.b2": { es: "Solución adaptada", en: "Tailored solution" },
  "notech.b3": { es: "Implementación guiada", en: "Guided implementation" },
  "notech.b4": { es: "Entrega lista para usar", en: "Ready-to-use handoff" },

  // Services / Planes Section
  "services.title": { es: "Elegí por dónde empezar", en: "Choose where to start" },
  "services.subtitle": {
    es: "Cada negocio está en una etapa distinta. Podemos empezar por una web, una automatización puntual o una solución más completa.",
    en: "Every business is at a different stage. We can start with a website, a specific automation, or a more comprehensive solution.",
  },
  "services.consult": { es: "Hablemos", en: "Let's talk" },
  "services.popular": { es: "Más elegido", en: "Most popular" },

  "services.p1.name": { es: "Presencia Online", en: "Online Presence" },
  "services.p1.desc": {
    es: "Para negocios que necesitan verse profesionales y empezar a captar consultas desde internet.",
    en: "For businesses that need a professional look and want to start capturing inquiries from the web.",
  },
  "services.p1.items": {
    es: "Sitio web o landing page profesional|Diseño adaptado a tu marca|Textos orientados a conversión|Botón de WhatsApp y formulario de contacto|Optimización inicial para buscadores|Publicación online",
    en: "Professional website or landing page|Custom design matching your brand|Conversion-oriented copywriting|WhatsApp button and contact form|Initial search engine optimization|Online launch",
  },

  "services.p2.name": { es: "Web + Automatización", en: "Web + Automation" },
  "services.p2.desc": {
    es: "Para negocios que quieren una presencia online profesional y además ordenar consultas, leads o pedidos.",
    en: "For businesses seeking a professional online presence who also want to organize inquiries, leads, or orders.",
  },
  "services.p2.items": {
    es: "Todo lo del plan Presencia Online|Formularios conectados a planillas, email o CRM|Integración con WhatsApp|Automatización de consultas o leads|Registro ordenado de información|Documentación básica de uso",
    en: "Everything in the Online Presence plan|Forms connected to sheets, email, or CRM|WhatsApp integration|Inquiries or leads automation|Organized records of information|Basic user documentation",
  },

  "services.p3.name": { es: "Solución Digital Completa", en: "Complete Digital Solution" },
  "services.p3.desc": {
    es: "Para negocios que necesitan una solución más robusta, con web, automatización, IA e integración de herramientas.",
    en: "For businesses that need a more robust solution, featuring a website, automation, AI, and tool integrations.",
  },
  "services.p3.items": {
    es: "Sitio web, catálogo o e-commerce inicial|Automatizaciones entre herramientas|IA aplicada a clasificación, documentos o respuestas|Integraciones con APIs o webhooks|Dashboard o registro de métricas si aplica|Soporte y evolución por etapas",
    en: "Website, digital catalog, or simple e-commerce|Automations between multiple tools|AI applied to sorting, documents, or replies|API or webhook integrations|Dashboard or metrics tracking if applicable|Step-by-step support and evolution",
  },

  // Projects General Section
  "projects.title": { es: "Proyectos realizados", en: "Projects completed" },
  "projects.subtitle": {
    es: "Algunos ejemplos de sitios, catálogos, e-commerce y soluciones digitales desarrolladas para distintos tipos de negocio.",
    en: "Some examples of websites, catalogs, e-commerce, and digital solutions developed for different types of businesses.",
  },
  "projects.view": { es: "Ver proyecto", en: "View project" },
  "projects.all": { es: "Ver todos los proyectos", en: "View all projects" },
  "projects.categories.all": { es: "Todos", en: "All" },
  "projects.categories.webApp": { es: "Aplicación Web", en: "Web App" },
  "projects.categories.webDev": { es: "Desarrollo Web", en: "Web Development" },
  "projects.categories.ecommerce": { es: "E-commerce", en: "E-commerce" },
  "projects.details": { es: "Ver detalles", en: "View details" },
  "projects.problem": { es: "Problema", en: "Problem" },
  "projects.solution": { es: "Solución", en: "Solution" },
  "projects.stack": { es: "Stack", en: "Stack" },
  "projects.contribution": { es: "Mi contribución", en: "My contribution" },
  "projects.livedemo": { es: "Ver demo en vivo", en: "View live demo" },
  "projects.repo": { es: "Ver repositorio", en: "View repository" },
  "projects.docs": { es: "Documentación", en: "Documentation" },
  "projects.featured": { es: "Destacado", en: "Featured" },

  // Process / Cómo trabajo
  "process.title": { es: "Simple, claro y por etapas", en: "Simple, clear and step-by-step" },
  "process.s1.title": { es: "Entiendo tu negocio", en: "Understanding your business" },
  "process.s1.desc": {
    es: "Revisamos qué ofrecés, cómo vendés, qué herramientas usás y qué parte del proceso te está generando más pérdida de tiempo o desorden.",
    en: "We review your offerings, sales model, current tools, and identify which part of your process is costing you the most time or creating disorder.",
  },
  "process.s2.title": { es: "Defino una solución clara", en: "Defining a clear solution" },
  "process.s2.desc": {
    es: "Puede ser una web, una landing, un catálogo, una automatización o una integración entre varias herramientas.",
    en: "It could be a website, a landing page, a catalog, an automation, or an integration between multiple tools.",
  },
  "process.s3.title": { es: "Diseño y desarrollo", en: "Design and development" },
  "process.s3.desc": {
    es: "Construyo la solución con foco en claridad, usabilidad, estética profesional y funcionamiento real.",
    en: "I build the solution focusing on clarity, usability, professional aesthetics, and real-world performance.",
  },
  "process.s4.title": { es: "Conecto y automatizo", en: "Connecting and automating" },
  "process.s4.desc": {
    es: "Cuando hace falta, conecto formularios, WhatsApp, emails, planillas, bases de datos o herramientas externas.",
    en: "Whenever necessary, I connect forms, WhatsApp, emails, spreadsheets, databases, or external tools.",
  },
  "process.s5.title": { es: "Te dejo todo listo para usar", en: "Handing over ready to use" },
  "process.s5.desc": {
    es: "La idea es que tengas una solución práctica, entendible y preparada para acompañar el crecimiento de tu negocio.",
    en: "The goal is for you to have a practical, easy-to-understand solution that is ready to support your business growth.",
  },

  // About Me / Sobre MafeTech
  "about.label": { es: "SOBRE MAFETECH", en: "ABOUT MAFETECH" },
  "about.name": { es: "María Fernanda Moreno", en: "María Fernanda Moreno" },
  "about.role": { es: "Desarrollo Web · Automatización · Soluciones Digitales para Negocios", en: "Web Development · Automation · Digital Solutions for Businesses" },
  "about.subtitle": { es: "Soluciones digitales para negocios reales", en: "Digital solutions for real-world businesses" },
  "about.p1": {
    es: "Soy María Fernanda Moreno, creadora de MafeTech. Desarrollo soluciones digitales para negocios que necesitan mejorar su presencia online, ordenar procesos y ahorrar tiempo con automatizaciones.",
    en: "I am María Fernanda Moreno, creator of MafeTech. I develop digital solutions for businesses that need to improve their online presence, organize processes and save time with automations.",
  },
  "about.p2": {
    es: "Combino desarrollo web, automatización e inteligencia artificial para crear páginas, catálogos, landing pages y flujos de trabajo pensados para problemas reales: captar clientes, responder mejor, organizar información y reducir tareas manuales.",
    en: "I combine web development, automation and artificial intelligence to build pages, catalogs, landing pages and workflows designed for real problems: acquiring clients, responding better, organizing information and reducing manual tasks.",
  },
  "about.p3": {
    es: "Trabajo con una mirada práctica: primero entiendo el negocio y después propongo la solución tecnológica más conveniente.",
    en: "I work with a practical mindset: I first understand the business and then propose the most convenient technological solution.",
  },
  "about.b1.title": { es: "Soluciones pensadas para tu negocio", en: "Solutions designed for your business" },
  "about.b1.desc": {
    es: "No trabajo con plantillas genéricas. Busco entender qué necesitás vender, ordenar o automatizar para crear una solución útil.",
    en: "I don't use generic templates. I seek to understand what you need to sell, organize, or automate in order to create a useful solution.",
  },
  "about.b2.title": { es: "Claridad desde el inicio", en: "Clarity from the start" },
  "about.b2.desc": {
    es: "Te explico qué se va a construir, qué incluye cada etapa y qué necesitás para ponerlo en marcha.",
    en: "I explain what will be built, what each stage includes, and what you need to get it up and running.",
  },
  "about.b3.title": { es: "Web + automatización", en: "Web + automation" },
  "about.b3.desc": {
    es: "Puedo ayudarte tanto con la presencia online como con los procesos internos que hacen que el negocio funcione mejor.",
    en: "I can assist you with both your online presence and the internal processes that make the business run better.",
  },
  "about.b4.title": { es: "Entrega documentada", en: "Documented handoff" },
  "about.b4.desc": {
    es: "Cuando el proyecto lo requiere, dejo una explicación clara para que sepas cómo usar la solución entregada.",
    en: "When the project requires it, I provide a clear explanation so you know how to use the delivered solution.",
  },

  // Tech
  "tech.title": { es: "Herramientas que uso para construir soluciones", en: "Tools I use to build solutions" },
  "tech.desc": {
    es: "Trabajo con herramientas modernas para crear soluciones rápidas, escalables y adaptadas a cada proyecto.",
    en: "I work with modern tools to build fast, scalable solutions tailored to each project.",
  },
  "tech.footer": {
    es: "Pero lo importante no es la herramienta: es que la solución funcione para tu negocio.",
    en: "But the most important thing is not the tool: it is that the solution works for your business.",
  },

  // CTA
  "cta.title": { es: "¿Querés mejorar la presencia online o automatizar tareas de tu negocio?", en: "Want to improve your online presence or automate your business tasks?" },
  "cta.subtitle": {
    es: "Contame qué necesitás resolver y evaluamos una solución simple, profesional y adaptada a tu etapa actual.",
    en: "Tell me what you need to solve and we will evaluate a simple, professional solution adapted to your current stage.",
  },
  "cta.btn1": { es: "Hablemos por WhatsApp", en: "Let's talk on WhatsApp" },
  "cta.btn2": { es: "Ver proyectos realizados", en: "View completed projects" },

  // Contact
  "contact.title": { es: "Contacto", en: "Contact" },
  "contact.response": { es: "Respondemos en menos de 24 horas", en: "We respond in less than 24 hours" },
  "contact.whatsapp": { es: "Hablemos por WhatsApp", en: "Let's talk on WhatsApp" },

  // Footer
  "footer.desc": {
    es: "Sitios web, presencia online y automatizaciones para negocios que quieren vender mejor, ahorrar tiempo y trabajar de forma más ordenada.",
    en: "Websites, online presence, and automations for businesses that want to sell better, save time, and work in a more organized way.",
  },
  "footer.nav": { es: "Navegación", en: "Navigation" },
  "footer.contact": { es: "Contacto", en: "Contact" },
  "footer.location": { es: "© 2026 MafeTech. Todos los derechos reservados.", en: "© 2026 MafeTech. All rights reserved." },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>("es");

  const t = (key: string): string => {
    return translations[key]?.[lang] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
