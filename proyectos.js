// ===================================================================
//  PROYECTOS DEL PORTFOLIO
//  Para añadir uno nuevo: copia un bloque { ... }, pégalo arriba del
//  todo (el primero de la lista sale primero en la web) y cambia los
//  textos. Guarda y sube el archivo a GitHub.
//
//  estado: "terminado"  -> LED verde
//          "en-curso"   -> LED ámbar
//  areas: una o varias de "redes", "sistemas", "contenedores", "datos"
//         (sirven para el filtro y para el rack de la portada)
//  enlaces: déjalo vacío [] si todavía no hay nada que enlazar.
// ===================================================================

const PROYECTOS = [
  {
    titulo: "Detector de plagio con IA local",
    anyo: "2026",
    contexto: "Proyecto final del Curso de Especialización en IA y Big Data, Institut Sa Palomera",
    estado: "terminado",
    areas: ["datos", "contenedores"],
    resumen:
      "Compara los proyectos nuevos de los alumnos con el histórico de proyectos del instituto y calcula la probabilidad de que un trabajo sea plagio, indicando a qué proyecto anterior se parece más.",
    detalles: [
      "Analiza tanto la memoria en PDF como los archivos del propio proyecto.",
      "El modelo de lenguaje se ejecuta en local con Ollama, dentro de un contenedor Docker, sin depender de servicios externos.",
      "No decide por sí solo: da una probabilidad y una referencia para que el profesor lo revise.",
    ],
    tecnologias: ["Python", "Ollama", "Docker", "LLM en local"],
    enlaces: [
      // { texto: "Código en GitHub", url: "https://github.com/USUARIO/detector-plagio" },
    ],
  },
  {
    titulo: "Creación y monitorización de un entorno web",
    anyo: "2024",
    contexto: "Proyecto final de ASIR, en grupo de 3 personas, Institut Sa Palomera, más de 400 horas",
    estado: "terminado",
    areas: ["redes", "sistemas", "contenedores"],
    resumen:
      "Infraestructura completa construida por partes: desde virtualizar los servidores hasta desplegar las webs, monitorizarlas, automatizarlas y llevarlas a la nube. Mis partes: Docker (Compose, Swarm y Kubernetes), Ansible, WordPress y Power Apps.",
    detalles: [
      "Virtualización con Proxmox VE: instalación, configuración y máquinas virtuales para alojar el resto del proyecto.",
      "Formularios web en PHP, HTML y CSS conectados a MySQL, con inicio de sesión, validación de datos y envío por correo de un código de validación aleatorio.",
      "Tienda online con WordPress (plugins, foro, copias de seguridad, limitación de intentos de acceso) y una app en Power Apps para dar de alta y gestionar profesores.",
      "Contenedores: entorno LAMP con Docker Compose, migrado a un clúster Docker Swarm con medidas de seguridad y después a Kubernetes.",
      "Monitorización con Zabbix: alertas de hardware y software por correo, scripts en Bash, dashboards personalizados e informes diarios en PDF.",
      "Automatización con Ansible: playbooks para comprobar conexiones y red y mantener los servidores actualizados.",
      "IoT con Home Assistant: sensores de movimiento, humo, temperatura y humedad guardando datos en una base de datos y mostrándolos en una web.",
      "Diseño de un CPD para un hotel (seguridad física, red en 3 capas, VLANs, presupuesto) e instalación práctica de dos racks TOR con VLANs y Spanning Tree.",
      "AWS: despliegue del WordPress y los formularios en EC2 y RDS, y laboratorios de CloudFront, IAM, CloudWatch, balanceadores y Auto Scaling.",
    ],
    tecnologias: ["Proxmox", "Docker", "Kubernetes", "Zabbix", "Ansible", "AWS", "PHP / MySQL", "WordPress", "Home Assistant", "Cisco"],
    enlaces: [
      { texto: "Ver en GitHub", url: "https://github.com/1997dbancila-collab/proyecto-asir-entorno-web" },
    ],
  },
  {
    titulo: "Monitorización de dispositivos de red",
    anyo: "2024",
    contexto: "Prácticas Erasmus+ en eDynamix, Stara Zagora, Bulgaria",
    estado: "terminado",
    areas: ["sistemas", "redes", "datos"],
    resumen:
      "Aplicación web para ver en tiempo real el estado de dispositivos distribuidos en la red, montada sobre una infraestructura virtualizada.",
    detalles: [
      "Servidores y red virtualizados con Proxmox VE.",
      "Aplicación web en PHP y JavaScript para la monitorización y la telemetría de los dispositivos.",
      "Base de datos MariaDB/MySQL para guardar y analizar los logs de red.",
    ],
    tecnologias: ["Proxmox", "PHP", "JavaScript", "MariaDB"],
    enlaces: [],
  },
];
