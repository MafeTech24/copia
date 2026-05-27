// ─── Project image imports ──────────────────────────────────────────────────
import tonioMiniMarket from "../assets/tonioMiniMarket.jpg";
import arquetipoIA from "../assets/arquetipoIA.jpg";
import bannerPrettyLady from "../assets/bannerPrettyLady.jpg";
import amoblamientosElReyNorte from "../assets/amoblamientosElReyNorte.jpg";
import patitasFelices from "../assets/patitasFelices.jpg";
import emilyHair from "../assets/emilyHair.jpg";
import furnarius from "../assets/furnarius.jpg";

export type ProjectCategory = "Aplicación Web" | "Desarrollo Web" | "E-commerce";

export interface ProjectText {
  es: string;
  en: string;
}

export interface Project {
  id: string;
  category: ProjectCategory;
  title: ProjectText;
  problem: ProjectText;
  solution: ProjectText;
  stack: string[];
  contribution: ProjectText;
  image: string;
  isFeatured?: boolean;
  liveUrl?: string;
  repoUrl?: string;
  documentUrl?: string;
}

export const projects: Project[] = [
  {
    id: "arquetipo-ia",
    category: "Aplicación Web",
    title: {
      es: "ArquetipoIA — Generador inteligente de perfiles de cliente",
      en: "ArquetipoIA — Intelligent customer profile generator"
    },
    problem: {
      es: "Freelancers y agencias de LATAM pierden tiempo construyendo perfiles de cliente ideal (buyer personas) manualmente, sin una herramienta rápida y adaptada a su mercado.",
      en: "Freelancers and agencies in LATAM waste time building ideal customer profiles (buyer personas) manually, without a fast tool tailored to their market."
    },
    solution: {
      es: "Aplicación web que genera perfiles de cliente detallados en segundos a partir de datos básicos del negocio del usuario, utilizando inteligencia artificial.",
      en: "Web application that generates detailed customer profiles in seconds from basic business data using artificial intelligence."
    },
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Gemini AI", "Supabase", "Vercel"],
    contribution: {
      es: "• Desarrollo completo del diseño visual y la interfaz web\n• Conexión con inteligencia artificial para la generación estructurada de perfiles\n• Sistema de límites por usuario para controlar el uso\n• Registro automático de datos en base de datos",
      en: "• Full design and implementation of the user interface\n• AI integration for structured profile generation\n• User limit control system to manage usage\n• Automatic data persistence in database"
    },
    image: arquetipoIA,
    liveUrl: "https://arquetipo-ia-entrega-final.vercel.app/",
  },
  {
    id: "patitas-felices-grooming-web-app",
    category: "Desarrollo Web",
    title: {
      es: "Patitas Felices — Web profesional con turnos por WhatsApp",
      en: "Patitas Felices — Professional website with WhatsApp appointments"
    },
    problem: {
      es: "Las peluquerías caninas suelen gestionar turnos de forma desordenada por teléfono o WhatsApp, perdiendo datos de los clientes y dedicando horas a responder lo mismo.",
      en: "Pet grooming salons often manage appointments messily via phone or WhatsApp, losing client data and spending hours answering repetitive questions."
    },
    solution: {
      es: "Sitio web interactivo que permite a los dueños registrar a su mascota, seleccionar servicios y enviar un pedido de turno estructurado directo al WhatsApp del negocio.",
      en: "Interactive website allowing pet owners to register their pets, select services, and send structured appointment requests directly to the business's WhatsApp."
    },
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "Shadcn/UI", "WhatsApp Deep Linking"],
    contribution: {
      es: "• Diseño del flujo estructurado para la reserva de turnos\n• Generación automática de mensajes con toda la información formateada\n• Galería interactiva con los servicios y transformaciones del salón",
      en: "• Designed the structured appointment booking flow\n• Automatic message generation with formatted client and pet data\n• Interactive gallery displaying salon services and pet makeovers"
    },
    image: patitasFelices,
    liveUrl: "https://patitasfelices-spa.vercel.app/",   
  },
  {
    id: "emily-hair-studio-web-app",
    category: "Desarrollo Web",
    title: {
      es: "Emily Hair Studio — Sitio web con diagnóstico inteligente",
      en: "Emily Hair Studio — Website with intelligent diagnostic tool"
    },
    problem: {
      es: "Los salones de belleza reciben consultas incompletas sobre coloración o tratamientos, requiriendo interminables preguntas manuales antes de pasar un presupuesto.",
      en: "Beauty salons receive incomplete inquiries about coloring or treatments, requiring endless questions before giving a quote."
    },
    solution: {
      es: "Aplicación web que digitaliza la pre-consulta con un test interactivo. El cliente sube fotos, responde preguntas sobre su cabello y envía el diagnóstico por WhatsApp.",
      en: "Web application that digitalizes pre-consultation with an interactive quiz. Clients upload photos, answer hair health questions, and send the diagnostic report to WhatsApp."
    },
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "WhatsApp Deep Linking"],
    contribution: {
      es: "• Creación del test de diagnóstico interactivo y paso a paso\n• Integración para adjuntar imágenes y procesar el formulario\n• Conexión directa a WhatsApp con el resumen de la pre-consulta",
      en: "• Developed the step-by-step interactive diagnostic quiz\n• Enabled image attachments and processing within the form\n• Seamless WhatsApp integration with pre-consultation summary"
    },
    image: emilyHair,
    liveUrl: "https://emilyhairstudio.vercel.app/",
  },
  {
    id: "furnariusEventos",
    category: "Desarrollo Web",
    title: {
      es: "Furnarius Eventos — Sitio institucional para servicios de ambientación",
      en: "Furnarius Eventos — Corporate website for event styling"
    },
    problem: {
      es: "Servicio de ambientación de eventos sin presencia digital, limitando su alcance y la confianza de clientes corporativos o particulares.",
      en: "Event design service without an online presence, limiting its reach and trust among corporate or private clients."
    },
    solution: {
      es: "Sitio web de alto impacto visual que comunica claramente los servicios del estudio, muestra galerías de alta resolución y cuenta con formulario de contacto directo.",
      en: "High-impact visual website presenting the studio's services, high-resolution galleries of past events, and a direct contact form."
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "GitHub", "Lovable (IA)"],
    contribution: {
      es: "• Definición de la estructura y estética del sitio orientada a la conversión\n• Optimización de imágenes para carga rápida de galerías fotográficas\n• Integración de llamadas a la acción claras para recibir consultas",
      en: "• Defined website structure and aesthetics optimized for conversion\n• Image optimization for fast loading of high-resolution galleries\n• Integration of clear calls to action to drive inquiries"
    },
    image: furnarius,
    liveUrl: "https://furnarius-eventos.vercel.app/",
  },
  {
    id: "tonio-minimarket",
    category: "E-commerce",
    title: {
      es: "Tonio MiniMarket — Tienda online con pedidos por WhatsApp",
      en: "Tonio MiniMarket — Online store with WhatsApp ordering"
    },
    problem: {
      es: "Comercio de barrio que gestionaba pedidos por teléfono o mensajes desordenados, requiriendo mucho tiempo de atención manual para tomar cada pedido.",
      en: "Local store managing orders via phone call or disorganized messages, consuming substantial manual time to take down each order."
    },
    solution: {
      es: "E-commerce simple con catálogo digital autogestionado, carrito de compras, cálculo de envío por distancia y envío de pedido formateado a WhatsApp.",
      en: "Simple e-commerce with a self-managed catalog, shopping cart, automatic delivery cost calculation, and formatted order dispatch to WhatsApp."
    },
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "WhatsApp Deep Linking", "OpenStreetMap", "Vercel"],
    contribution: {
      es: "• Desarrollo del catálogo digital y carrito de compras adaptado a celulares\n• Sistema de cálculo automático de envío usando mapa digital\n• Generación de ticket y envío estructurado a WhatsApp",
      en: "• Developed mobile-friendly digital catalog and shopping cart\n• Implemented automatic shipping cost calculation based on map distance\n• Integrated ticket generator and structured WhatsApp checkout"
    },
    image: tonioMiniMarket,
    liveUrl: "https://toniominimarketnew.vercel.app/",
  },
  {
    id: "pretty-lady-boutique",
    category: "E-commerce",
    title: {
      es: "Pretty Lady Boutique — E-commerce visual para marca de indumentaria",
      en: "Pretty Lady Boutique — Visual e-commerce for clothing brand"
    },
    problem: {
      es: "Marcas de indumentaria que necesitan mostrar su catálogo premium de forma atractiva y ofrecer atención personalizada 24/7 sin saturar al equipo de ventas.",
      en: "Clothing brands needing to showcase their premium catalog attractively and offer 24/7 personalized support without overloading the sales team."
    },
    solution: {
      es: "Tienda de indumentaria online de alta calidad con catálogo interactivo, filtros de talle y color, y un asistente virtual integrado que ayuda a elegir prendas según el inventario.",
      en: "High-end online clothing store with interactive catalog, size/color filters, and an integrated virtual assistant to recommend outfits from inventory."
    },
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Shadcn/UI", "Framer Motion", "Supabase", "Gemini AI", "Vercel"],
    contribution: {
      es: "• Diseño de la experiencia e-commerce y visualización de productos\n• Integración de chat inteligente para guiar al usuario en la compra\n• Gestión automatizada del stock y talle de prendas",
      en: "• Designed the e-commerce user experience and product catalog layout\n• Integrated intelligent chatbot assistant to guide users in their purchases\n• Automated stock and size variation management"
    },
    image: bannerPrettyLady,
    liveUrl: "https://pretty-lady-boutique.vercel.app/",
  },
  {
    id: "amoblamientos-rey-norte",
    category: "E-commerce",
    title: {
      es: "Amoblamientos El Rey del Norte — Catálogo digital con consultas por WhatsApp",
      en: "Amoblamientos El Rey del Norte — Digital catalog with WhatsApp inquiries"
    },
    problem: {
      es: "Fábrica de muebles artesanales que no tenía cómo mostrar su variedad de productos ni materiales, perdiendo clientes que querían ver opciones online.",
      en: "Artisanal furniture factory with no way to display its product range and materials online, losing clients looking to browse before buying."
    },
    solution: {
      es: "Catálogo online filtrable por categorías con fichas detalladas de cada mueble (medidas, maderas) y botón para cotizar a medida por WhatsApp.",
      en: "Online catalog filterable by category, with detailed product sheets (dimensions, materials) and a WhatsApp quote button."
    },
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "WhatsApp Deep Linking", "Google Maps", "Vercel"],
    contribution: {
      es: "• Organización de productos e imágenes en categorías interactivas\n• Botón directo de consulta que incluye el nombre del mueble de interés\n• Optimización móvil para su uso en showroom presencial",
      en: "• Structured products and images into interactive categories\n• Direct WhatsApp inquiry button prepopulated with the product name\n• Mobile optimization for in-showroom use by sales reps"
    },
    image: amoblamientosElReyNorte,
    liveUrl: "https://amoblamientoselreydelnorte.vercel.app/",
  },
  {
    id: "artesaniaVeta",
    category: "E-commerce",
    title: {
      es: "Artesanía & Veta — E-commerce para muebles y diseño interior",
      en: "Artesanía & Veta — E-commerce for furniture and interior design"
    },
    problem: {
      es: "Estudio de carpintería y diseño de alta gama sin un canal digital a la altura de sus productos de lujo para recibir pedidos exclusivos.",
      en: "High-end carpentry and design studio lacking a digital channel that reflected the luxury status of their custom furniture."
    },
    solution: {
      es: "Sitio web e-commerce premium con imágenes inmersivas, personalizador de maderas y acabados, y canal automatizado para cotizar proyectos especiales.",
      en: "Premium e-commerce website with immersive visuals, wood finish customizer, and an automated system to request quotes for bespoke designs."
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Google AI Studio", "Vercel"],
    contribution: {
      es: "• Desarrollo frontend con diseño y animaciones de alta gama\n• Creación de la herramienta de pre-visualización de acabados y dimensiones\n• Conexión de base de datos para cargar y editar el inventario",
      en: "• Developed premium frontend with high-end animations and layout\n• Built the pre-visualization tool for finishes and dimensions\n• Configured database connectivity to easily load and edit catalog items"
    },
    image: new URL("../assets/artesani&beta.jpg", import.meta.url).href,
    liveUrl: "https://artesaniaveta.vercel.app/",
  },
];
