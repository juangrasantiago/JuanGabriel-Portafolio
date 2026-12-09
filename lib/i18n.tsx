"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

export type Lang = "en" | "es"

type Dict = typeof translations.en

export const translations = {
  en: {
    nav: {
      about: "About",
      certifications: "Certs",
      skills: "Skills",
      projects: "Projects",
      labs: "Labs",
      contact: "Contact",
      switchTo: "ES",
      switchLabel: "Switch to Spanish",
    },
    hero: {
      badge: "Ready to work",
      role: "SAP ABAP Cloud Developer | Cybersecurity",
      bio: "Developer with a background in Web Application Development and a specialization in Cybersecurity, expanding my profile in the SAP ecosystem with ABAP Cloud and SAP BTP through Experis Academy. I'm looking to join an SAP team where I can keep growing, and I'm also open to cybersecurity roles (pentesting and security analysis), where I continue to train. I bring adaptability, problem-solving and a solid security foundation.",
      viewProjects: "Projects",
      getInTouch: "Get in touch",
    },
    about: {
      index: "01",
      title: "About Me",
      p1: "I'm a developer with a background in Web Application Development and a specialization in Cybersecurity, currently expanding my profile in the SAP ecosystem through Experis Academy, with hands-on training in ABAP Cloud and SAP BTP. I'm passionate about protecting systems and understanding the mindset of attackers. My career began with a curiosity about how networks work and soon evolved into a focus on their security.",
      p2a: "I hold four SAP certifications (ABAP Cloud, Integration Developer, Joule Studio Developer and Business AI Platform Administrator), as well as the",
      p2b: "and",
      p2c: " certifications and Microsoft's SQL AI Developer Associate. I dedicate my time to developing practical skills through home labs and personal projects, capturing packets, analyzing web applications, and strengthening Linux environments.",
      p3: "I'm looking to join an SAP team where I can keep growing, and I'm also open to cybersecurity roles (pentesting and security analysis), where I continue to train. I'm eager to contribute to a solid security posture and keep learning every day.",
      highlights: [
        {
          title: "Security First",
          desc: "Vulnerability assessment, threat modeling, and defensive analysis.",
        },
        {
          title: "Cloud Native",
          desc: "Azure fundamentals, identity, and secure infrastructure design.",
        },
        {
          title: "Hands-On Labs",
          desc: "Continuous practice with offensive and defensive tooling.",
        },
      ],
    },
    certifications: {
      index: "02",
      title: "Certifications",
      verified: "Verified",
      viewCertificate: "View Certificate",
      sapLabel: "SAP",
      otherLabel: "Cloud, Data, Cybersecurity & Networking",
      sapItems: [
        {
          code: "Business AI Platform Admin",
          name: "SAP Certified - SAP Business AI Platform Administrator",
          issuer: "SAP",
          desc: "Assesses the candidate's ability to manage and administer SAP BTP environments.",
          url: "https://www.credly.com/badges/e60a53e8-7ee3-43b7-922a-eb1f36be1f3d/public_url"
        },
        {
          code: "ABAP Cloud (Beta)",
          name: "SAP Certified - Backend Developer - ABAP Cloud (Beta Version)",
          issuer: "SAP",
          desc: "Verifies core ABAP principles, data modeling, object-oriented design and application development with the RAP programming model.",
          url: "https://www.credly.com/badges/09334caa-835d-4fbd-8340-4f8d1190e62b/public_url"
        },
        {
          code: "Joule Studio",
          name: "SAP Certified - Joule Studio Developer",
          issuer: "SAP",
          desc: "Validates the core knowledge of the Joule Studio Developer profile: AI-assisted development on SAP Business Technology Platform.",
          url: "https://www.credly.com/badges/718c5538-41e4-4263-9a2c-9e3a4ac21d71/public_url"
        },
        {
          code: "Integration Developer",
          name: "SAP Certified - Integration Developer",
          issuer: "SAP",
          desc: "Validates the core knowledge of the SAP Integration Developer profile, focused on business data integration with SAP Integration Suite.",
          url: "https://www.credly.com/badges/9b8bdae3-87ef-4009-ba80-18a919cca33e/public_url"
        },
      ],
      items: [
        {
          code: "DP-800",
          name: "Microsoft Certified: SQL AI Developer Associate",
          issuer: "Microsoft",
          desc: "Validates expertise in designing and developing AI-enabled database solutions across Microsoft SQL platforms (SQL Server, Azure SQL and SQL databases in Microsoft Fabric).",
          url: "https://learn.microsoft.com/api/credentials/share/es-es/JuanGraSantiago-9953/80CE328954E917E8?sharingId=34D4067DDEA4C53F"
        },
        {
          code: "AZ-900",
          name: "Microsoft Azure Fundamentals",
          issuer: "Microsoft",
          desc: "Core cloud concepts, Azure services, pricing, and governance.",
          pdf: "/certs/Credencial az900 - Juan Gabriel.pdf"
        },
        {
          code: "SC-900",
          name: "Security, Compliance & Identity Fundamentals",
          issuer: "Microsoft",
          desc: "Security, compliance, and identity concepts across Microsoft cloud.",
          pdf: "/certs/CertificadoSC-900.pdf"
        },
        {
          code: "NDG Linux Essentials",
          name: "NDG Linux Essentials",
          issuer: "Cisco Networking Academy / NDG",
          desc: "Linux operating system fundamentals, command line usage, and file permissions.",
          pdf: "/certs/NDG-Linux-Essentials.pdf"
        },
        {
          code: "Cybersecurity Program",
          name: "Cybersecurity Program",
          issuer: "The Valley Digital Business School / Red.es",
          desc: "253-hour program covering cybersecurity fundamentals, pentesting, and digital forensics.",
          pdf: "/certs/Certificado-Ciberseguridad-TheValley.pdf"
        },
        {
          code: "CCNA Prep",
          name: "Cisco Network Technologies – CCNA Preparation",
          issuer: "PUE DATA S.L. (SEPE)",
          desc: "160-hour course on Cisco routing and switching technologies, preparing for the CCNA certification.",
          pdf: "/certs/Diploma-CCNA-Cisco.pdf"
        },
      ],
    },
    skills: {
      index: "03",
      title: "Skills & Tooling",
      groups: [
        { category: "SAP", items: ["ABAP Cloud", "ABAP OO", "RAP", "SAP BTP", "SAP CAP", "Integration Suite", "Joule Studio", "Eclipse ADT"] },
        { category: "Languages", items: ["Python", "JavaScript", "SQL", "HTML", "CSS"] },
        { category: "Cloud & Systems", items: ["Azure", "Linux", "Docker"] },
        { category: "Security Tools", items: ["Nmap", "Wireshark", "Burp Suite", "Mestasploit", "John the Ripper"] },
        { category: "Workflow", items: ["GitHub"] },
      ],
    },
    projects: {
      index: "04",
      title: "Projects",
      securityLabel: "Cybersecurity",
      sapLabel: "SAP ABAP Cloud",
      sapItems: [
        {
          title: "AEROFLOTA — Fleet & Maintenance Management",
          desc: "Fleet and aircraft maintenance management application built with ABAP Cloud and object-oriented programming. It models passenger and cargo aircraft through inheritance, tracks flight hours, inspections and operating costs, logs workshop interventions and validates registration numbers. Includes unit and integration tests, a technical report and a traceability matrix.",
          tags: ["SAP ABAP Cloud", "ABAP OO", "ADT", "ABAP Unit"],
          github: "https://github.com/juangrasantiago/AEROFLOTA-ABAP-CLOUD",
          demo: ""
        },
      ],
      items: [
        {
          title: "JGScan",
          desc: "TCP port scanner with service detection, risk analysis, and report export. Developed as a portfolio project in cybersecurity/ethical hacking.",
          tags: ["Nmap", "Python", "Linux"],
          github: "https://github.com/juangrasantiago/JGScan",
          demo: ""
        },
        {
          title: "Burguer Q'Komo? — Digital menu website for restaurants",
          desc: "Digital menu for the fast-food restaurant Q'Komo?. A static website built using HTML, CSS, and vanilla JavaScript, without frameworks or external dependencies. It features a minimalist design with a dark background and an orange-red color palette. It includes sticky navigation, a hero section, and all menu categories organized and dynamically rendered directly from the code.",
          tags: ["Html", "CSS", "JavasCript"],
          github: "https://github.com/juangrasantiago/Burger-Q-Komo-",
          demo: "https://qkomo.vercel.app/#"
        },
        {
          title: "JGSAnalyzer",
          desc: "HTTP security header analysis tool developed in Python. Detects missing headers, classifies the risk, and generates JSON reports.",
          tags: ["Python"],
          github: "https://github.com/juangrasantiago/JGSAnalyzer",
          demo: ""
        },
        {
          title: "JGSPasswordKeys",
          desc: "Complex password generator with cryptographically secure entropy (secrets module) and an encrypted local vault (Fernet + PBKDF2-HMAC-SHA256) to store credentials by service, protected by a master password.",
          tags: ["Python", "Cryptography", "CLI"],
          github: "https://github.com/juangrasantiago/JGSPasswordKeys",
          demo: ""
        },
        {
          title: "FRIKIZONE",
          desc: "Final project for DAW degree, online website for selling board games and console games",
          tags: ["HTML", "CSS", "JavaScript", "PHP"],
          github: "https://github.com/juangrasantiago/FRIKIZONE",
          demo: ""
        },
      ],
    },
    labs: {
      index: "05",
      title: "Cybersecurity Labs",
      items: [
        {
          name: "Machines Completed — Write-Ups",
          desc: "Completed rooms covering enumeration, privilege escalation, and exploitation in controlled environments.",
          level: "Intermediate",
        },
        {
          name: "Packet Capture Analysis",
          desc: "Dissected live and recorded traffic with Wireshark to identify ARP spoofing, port scans, and exfiltration attempts.",
          level: "Hands-on",
        },
        {
          name: "Nmap Recon Lab",
          desc: "Mapped network topologies, fingerprinted services, and documented attack surface across isolated subnets.",
          level: "Hands-on",
        },
        {
          name: "Web Exploitation with Burp",
          desc: "Intercepted and manipulated requests to test for injection, broken auth, and insecure direct object references.",
          level: "Intermediate",
        },
      ],
    },
    contact: {
      index: "06",
      title: "Get In Touch",
      desc: "I'm actively seeking junior roles in cybersecurity and cloud. Whether you have an opportunity, a question, or just want to discuss something we have in common—my inbox is always open.",
      cta: "Say Hello",
    },
    footer: {
      built: "Built & secured by Juan Gabriel Santiago",
      designed: "Designed with Next.js & Tailwind",
    },
  },
  es: {
    nav: {
      about: "Sobre mí",
      certifications: "Certificaciones",
      skills: "Habilidades",
      projects: "Proyectos",
      labs: "Labs",
      contact: "Contacto",
      switchTo: "EN",
      switchLabel: "Cambiar a inglés",
    },
    hero: {
      badge: "Listo para Demostrar",
      role: "Desarrollador SAP ABAP Cloud | Ciberseguridad",
      bio: "Desarrollador con formación en Desarrollo de Aplicaciones Web y especialización en Ciberseguridad, ampliando mi perfil en el ecosistema SAP con ABAP Cloud y SAP BTP a través de Experis Academy. Busco incorporarme a un equipo SAP donde seguir creciendo, y también estoy abierto a oportunidades en ciberseguridad (pentesting y análisis), donde sigo formándome. Aporto capacidad de aprendizaje, adaptación y resolución de problemas, con una base sólida en seguridad.",
      viewProjects: "Proyectos",
      getInTouch: "Contáctame",
    },
    about: {
      index: "01",
      title: "Sobre mí",
      p1: "Soy desarrollador con formación en Desarrollo de Aplicaciones Web y especialización en Ciberseguridad, y actualmente amplío mi perfil en el ecosistema SAP a través de Experis Academy, con formación práctica en ABAP Cloud y SAP BTP. Con pasión por proteger sistemas y entender cómo piensan los atacantes. Mi camino empezó con la curiosidad por cómo funcionan las redes y pronto se convirtió en un enfoque por asegurarlas.",
      p2a: "Tengo cuatro certificaciones SAP (ABAP Cloud, Integration Developer, Joule Studio Developer y Business AI Platform Administrator), además de las certificaciones",
      p2b: "y",
      p2c: ", y la de Microsoft SQL AI Developer Associate. Dedico mi tiempo a desarrollar habilidades prácticas mediante laboratorios caseros y proyectos personales, capturando paquetes, analizando aplicaciones web y fortaleciendo entornos Linux.",
      p3: "Busco incorporarme a un equipo SAP donde seguir creciendo, y también estoy abierto a oportunidades en ciberseguridad (pentesting y análisis), donde sigo formándome. Quiero contribuir a una postura de seguridad sólida y seguir aprendiendo cada día.",
      highlights: [
        {
          title: "Seguridad primero",
          desc: "Evaluación de vulnerabilidades, modelado de amenazas y análisis defensivo.",
        },
        {
          title: "Cloud nativo",
          desc: "Fundamentos de Azure, identidad y diseño de infraestructura segura.",
        },
        {
          title: "Laboratorios prácticos",
          desc: "Práctica continua con herramientas ofensivas y defensivas.",
        },
      ],
    },
    certifications: {
      index: "02",
      title: "Certificaciones",
      verified: "Verificada",
      viewCertificate: "Ver certificado",
      sapLabel: "SAP",
      otherLabel: "Cloud, Datos, Ciberseguridad y Redes",
      sapItems: [
        {
          code: "Business AI Platform Admin",
          name: "SAP Certified - SAP Business AI Platform Administrator",
          issuer: "SAP",
          desc: "Evalúa la capacidad del candidato para gestionar y administrar entornos de SAP BTP.",
          url: "https://www.credly.com/badges/e60a53e8-7ee3-43b7-922a-eb1f36be1f3d/public_url"
        },
        {
          code: "ABAP Cloud (Beta)",
          name: "SAP Certified - Backend Developer - ABAP Cloud (Beta Version)",
          issuer: "SAP",
          desc: "Acredita los principios básicos de ABAP, el modelado de datos, el diseño orientado a objetos y el desarrollo de aplicaciones con el modelo RAP.",
          url: "https://www.credly.com/badges/09334caa-835d-4fbd-8340-4f8d1190e62b/public_url"
        },
        {
          code: "Joule Studio",
          name: "SAP Certified - Joule Studio Developer",
          issuer: "SAP",
          desc: "Valida el conocimiento fundamental del perfil Joule Studio Developer: desarrollo asistido por IA sobre SAP Business Technology Platform.",
          url: "https://www.credly.com/badges/718c5538-41e4-4263-9a2c-9e3a4ac21d71/public_url"
        },
        {
          code: "Integration Developer",
          name: "SAP Certified - Integration Developer",
          issuer: "SAP",
          desc: "Valida el conocimiento fundamental del perfil de desarrollador de integración de SAP, centrado en la integración de datos entre sistemas con SAP Integration Suite.",
          url: "https://www.credly.com/badges/9b8bdae3-87ef-4009-ba80-18a919cca33e/public_url"
        },
      ],
      items: [
        {
          code: "DP-800",
          name: "Microsoft Certified: SQL AI Developer Associate",
          issuer: "Microsoft",
          desc: "Valida la experiencia en diseño y desarrollo de soluciones de bases de datos con IA sobre las plataformas SQL de Microsoft (SQL Server, Azure SQL y bases de datos SQL en Microsoft Fabric).",
          url: "https://learn.microsoft.com/api/credentials/share/es-es/JuanGraSantiago-9953/80CE328954E917E8?sharingId=34D4067DDEA4C53F"
        },
        {
          code: "AZ-900",
          name: "Microsoft Azure Fundamentals",
          issuer: "Microsoft",
          desc: "Conceptos básicos de cloud, servicios de Azure, precios y gobernanza.",
          pdf: "/certs/Credencial az900 - Juan Gabriel.pdf"
        },
        {
          code: "SC-900",
          name: "Fundamentos de Seguridad, Cumplimiento e Identidad",
          issuer: "Microsoft",
          desc: "Conceptos de seguridad, cumplimiento e identidad en la nube de Microsoft.",
          pdf: "/certs/CertificadoSC-900.pdf"
        },
        {
          code: "NDG Linux Essentials",
          name: "NDG Linux Essentials",
          issuer: "Cisco Networking Academy / NDG",
          desc: "Fundamentos del sistema operativo Linux, uso de la línea de comandos y permisos de archivos.",
          pdf: "/certs/NDG-Linux-Essentials.pdf"
        },
        {
          code: "Programa en Ciberseguridad",
          name: "Programa en Ciberseguridad",
          issuer: "The Valley Digital Business School / Red.es",
          desc: "Programa de 253 horas sobre fundamentos de ciberseguridad, pentesting y análisis forense.",
          pdf: "/certs/Certificado-Ciberseguridad-TheValley.pdf"
        },
        {
          code: "Preparación CCNA",
          name: "Especialista en tecnologías de red Cisco – Preparación CCNA",
          issuer: "PUE DATA S.L. (SEPE)",
          desc: "Curso de 160 horas sobre routing y switching Cisco, preparación para la certificación CCNA.",
          pdf: "/certs/Diploma-CCNA-Cisco.pdf"
        },
      ],
    },
    skills: {
      index: "03",
      title: "Habilidades y herramientas",
      groups: [
        { category: "SAP", items: ["ABAP Cloud", "ABAP OO", "RAP", "SAP BTP", "SAP CAP", "Integration Suite", "Joule Studio", "Eclipse ADT"] },
        { category: "Lenguajes", items: ["Python", "JavaScript", "SQL", "HTML", "CSS",] },
        { category: "Cloud y sistemas", items: ["Azure", "Linux", "Docker"] },
        { category: "Herramientas de seguridad", items: ["Nmap", "Wireshark", "Burp Suite", "Mestasploit", "John the Ripper"] },
        { category: "Flujo de trabajo", items: ["GitHub"] },
      ],
    },
    projects: {
      index: "04",
      title: "Proyectos",
      securityLabel: "Ciberseguridad",
      sapLabel: "SAP ABAP Cloud",
      sapItems: [
        {
          title: "AEROFLOTA — Gestión de flota y mantenimiento",
          desc: "Aplicación de gestión de flota y mantenimiento de aeronaves desarrollada en ABAP Cloud con programación orientada a objetos. Modela aviones de pasajeros y de carga mediante herencia, controla horas de vuelo, revisiones y costes operativos, registra intervenciones de taller y valida matrículas. Incluye pruebas individuales y de integración, memoria técnica y matriz de trazabilidad.",
          tags: ["SAP ABAP Cloud", "ABAP OO", "ADT", "ABAP Unit"],
          github: "https://github.com/juangrasantiago/AEROFLOTA-ABAP-CLOUD",
          demo: ""
        },
      ],
      items: [
        {
          title: "JGScan",
          desc: "Escáner de puertos TCP con detección de servicios, análisis de riesgo y exportación de reportes. Desarrollado como proyecto de portafolio en ciberseguridad / hacking ético.",
          tags: ["Nmap", "Python", "Linux"],
          github: "https://github.com/juangrasantiago/JGScan",
          demo: ""
        },
        {
          title: "Burguer Q'Komo? — Web de carta digital para restaurante",
          desc: "Carta digital para el restaurante de comida rápida Q'Komo?. Web estática desarrollada con HTML, CSS y JavaScript vanilla, sin frameworks ni dependencias externas. Diseño minimalista con fondo oscuro y paleta naranja-rojiza. Incluye navegación sticky, hero section y todas las categorías del menú organizadas y renderizadas dinámicamente desde el propio código.",
          tags: ["Html", "CSS", "JavasCript"],
          github: "https://github.com/juangrasantiago/Burger-Q-Komo-",
          demo: "https://qkomo.vercel.app/#"
        },
        {
          title: "JGSAnalyzer",
          desc: "Herramienta de análisis de cabeceras de seguridad HTTP desarrollada en Python. Detecta cabeceras ausentes, clasifica el riesgo y genera reportes JSON.",
          tags: ["Python"],
          github: "https://github.com/juangrasantiago/JGSAnalyzer",
          demo: ""
        },
        {
          title: "JGSPasswordKeys",
          desc: "Generador de contraseñas complejas con entropía criptográfica real (módulo secrets) y bóveda cifrada local (Fernet + PBKDF2-HMAC-SHA256) para guardar credenciales por servicio, protegida con contraseña maestra.",
          tags: ["Python", "Criptografía", "CLI"],
          github: "https://github.com/juangrasantiago/JGSPasswordKeys",
          demo: ""
        },
        {
          title: "FRIKIZONE",
          desc: "Proyecto de fin de grado de DAW, página web online de venta de juegos de mesa y juegos de consola",
          tags: ["HTML", "CSS", "JavaScript", "PHP"],
          github: "https://github.com/juangrasantiago/FRIKIZONE",
          demo: ""
        },
      ],
    },
    labs: {
      index: "05",
      title: "Laboratorios de ciberseguridad",
      items: [
        {
          name: "Máquinas Realizadas — Write-Ups",
          desc: "Completé salas que cubren enumeración, escalada de privilegios y explotación en entornos controlados.",
          level: "Intermedio",
        },
        {
          name: "Análisis de captura de paquetes",
          desc: "Analicé tráfico en vivo y grabado con Wireshark para identificar ARP spoofing, escaneos de puertos e intentos de exfiltración.",
          level: "Práctico",
        },
        {
          name: "Laboratorio de reconocimiento con Nmap",
          desc: "Mapeé topologías de red, identifiqué servicios y documenté la superficie de ataque en subredes aisladas.",
          level: "Práctico",
        },
        {
          name: "Explotación web con Burp",
          desc: "Intercepté y manipulé peticiones para probar inyección, autenticación rota y referencias directas inseguras a objetos.",
          level: "Intermedio",
        },
      ],
    },
    contact: {
      index: "06",
      title: "Contacto",
      desc: "Estoy buscando activamente roles junior en ciberseguridad y cloud. Ya sea que tengas una oportunidad, una pregunta o solo quieras hablar de algo que tengamos en común — mi bandeja de entrada siempre estará abierta.",
      cta: "Saludar",
    },
    footer: {
      built: "Creado y asegurado por Juan Gabriel Santiago",
      designed: "Diseñado con Next.js y Tailwind",
    },
  },
} as const

type LanguageContextType = {
  lang: Lang
  setLang: (lang: Lang) => void
  toggle: () => void
  t: Dict
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en")

  useEffect(() => {
    const stored = window.localStorage.getItem("portfolio-lang") as Lang | null
    if (stored === "en" || stored === "es") {
      setLang(stored)
    }
  }, [])

  useEffect(() => {
    window.localStorage.setItem("portfolio-lang", lang)
    document.documentElement.lang = lang
  }, [lang])

  const toggle = () => setLang((prev) => (prev === "en" ? "es" : "en"))

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider")
  return ctx
}
