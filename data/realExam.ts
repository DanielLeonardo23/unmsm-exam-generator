import { ExamData } from "../types";

export const REAL_EXAM_DATA: ExamData = {
  meta: {
    semester: "2025-II",
    date: "Miércoles 10-12-25",
    group: "G1",
    type: "EXAMEN FINAL (Oficial)"
  },
  part1: [
    {
      id: 1,
      topic: "Simulación de phishing avanzado",
      text: "En un ejercicio avanzado de simulación de phishing, el indicador más sólido para que el Blue Team lo clasifique como incidente de seguridad de alta criticidad es:",
      options: [
        "El uso de un dominio gratuito en el remitente",
        "La presencia de un enlace acortado sin vista previa",
        "La correlación de múltiples reportes de usuarios con alertas del SIEM sobre conexiones a dominios recién registrados",
        "La existencia de faltas de ortografía en el cuerpo del correo"
      ]
    },
    {
      id: 2,
      topic: "Pentest interno con Pass-the-Hash",
      text: "Durante un pentest interno con movimiento lateral, el Red Team obtiene acceso a un servidor de archivos mediante Pass-the-Hash. ¿Qué acción prioritaria debe ejecutar el Blue Team para contener el incidente sin perder trazabilidad?",
      options: [
        "Formatear de inmediato el servidor comprometido",
        "Revocar y rotar credenciales afectadas mientras aísla el host del segmento de producción",
        "Reiniciar todos los controladores de dominio de la red",
        "Bloquear todo el tráfico saliente hacia Internet"
      ]
    },
    {
      id: 3,
      topic: "Simulación de ransomware",
      text: "En la simulación de ransomware en un laboratorio, el principal objetivo pedagógico para el Blue Team NO es:",
      options: [
        "Validar la efectividad y tiempos de restauración desde backups",
        "Analizar los logs para determinar el vector inicial de compromiso",
        "Probar la capacidad de negociación con los operadores del ransomware real",
        "Evaluar la rapidez en la activación del plan de respuesta a incidentes"
      ]
    },
    {
      id: 4,
      topic: "Ataques de inyección SQL",
      text: "En un ataque a aplicaciones web dentro del entorno de prácticas, el Red Team explota una vulnerabilidad de inyección SQL. ¿Qué control defensivo a nivel de aplicación representa una mejora estructural más robusta que un simple WAF?",
      options: [
        "Filtrado por lista negra de palabras clave SQL",
        "Uso sistemático de consultas parametrizadas y ORM seguros",
        "Ofuscación del código fuente en el servidor",
        "Cambio periódico del puerto de escucha del HTTP"
      ]
    },
    {
      id: 5,
      topic: "Ejercicios Purple Team",
      text: "En un ejercicio purple team, ¿qué característica distingue este enfoque de una mera alternancia de roles entre Red Team y Blue Team?",
      options: [
        "El uso exclusivo de herramientas open source",
        "La ejecución secuencial de ataques sin participación del Blue Team",
        "La colaboración en tiempo real para ajustar controles defensivos inmediatamente después de cada intento de ataque",
        "La rotación mensual de los miembros de cada equipo sin compartir hallazgos"
      ]
    },
    {
      id: 6,
      topic: "Diseño de ejercicios Red Team vs Blue Team",
      text: "Al diseñar las reglas del juego para un ejercicio Red Team vs Blue Team en una red de laboratorio compleja, ¿qué aspecto debe definirse con mayor precisión para evitar impactos no deseados en sistemas críticos?",
      options: [
        "La herramienta exacta de escaneo de puertos a utilizar",
        "La franja horaria en la que se enviarán correos de phishing",
        "El alcance técnico, segmentación de la infraestructura y sistemas explícitamente fuera de límites",
        "La cantidad mínima de vulnerabilidades que el Red Team debe encontrar"
      ]
    },
    {
      id: 7,
      topic: "Detección de movimiento lateral",
      text: "En un escenario de pentest lateral, el Blue Team observa conexiones RDP entre hosts que normalmente no se comunican. ¿Qué técnica de detección avanzada refuerza la identificación de movimiento lateral?",
      options: [
        "Solo revisar los logs de firewall de perímetro",
        "Implementar listas blancas de comunicación basada en mapas de relaciones normales entre hosts",
        "Bloquear todo el tráfico RDP en la red interna",
        "Analizar únicamente eventos de inicio de sesión fallidos"
      ]
    },
    {
      id: 8,
      topic: "Phishing con macros",
      text: "En el ejercicio de phishing, el Red Team introduce un adjunto ofimático con macros maliciosas. ¿Qué indicador técnico debería configurar el Blue Team para generar alertas en el SIEM?",
      options: [
        "Número de correos enviados en una hora",
        "Ejecución de procesos hijos inusuales desde aplicaciones de oficina (por ejemplo, cmd.exe o powershell.exe)",
        "Tamaño del adjunto mayor a 5 MB",
        "Uso de formato PDF en el adjunto"
      ]
    },
    {
      id: 9,
      topic: "Respuesta a ransomware",
      text: "En la simulación de ransomware, se detecta un pico abrupto de operaciones de escritura sobre archivos compartidos seguido de cambios masivos de extensión. ¿Cuál es la respuesta más adecuada del Blue Team en los primeros minutos?",
      options: [
        "Apagar todos los servidores de archivos sin previo aviso",
        "Desconectar de la red los hosts sospechosos y congelar evidencias, mientras se detiene el servicio de compartición en el segmento afectado",
        "Restaurar inmediatamente todos los archivos sin investigar",
        "Avisar al proveedor de Internet para que bloquee el tráfico entrante"
      ]
    },
    {
      id: 10,
      topic: "Ataques XSS",
      text: "En el ataque a aplicaciones web, el Red Team ejecuta un XSS almacenado para robar cookies de sesión. ¿Qué medida defensiva específica reduce de forma significativa el impacto de este ataque?",
      options: [
        "Establecer cookies con flags HttpOnly y Secure, junto con políticas de Content Security Policy estrictas",
        "Cambiar el banner del servidor web",
        "Implementar autenticación básica en todas las URLs",
        "Aumentar el tamaño máximo de las cookies"
      ]
    },
    {
      id: 11,
      topic: "Plataformas de entrenamiento",
      text: "En un laboratorio que utiliza plataformas como TryHackMe o Hack The Box, ¿cuál es el principal beneficio pedagógico para el Red Team respecto a un entorno puramente simulado en aula?",
      options: [
        "Mayor dependencia de soluciones comerciales de seguridad",
        "Exposición a escenarios realistas con infraestructuras y servicios diversos que reflejan entornos de producción",
        "Menor complejidad en los ejercicios prácticos",
        "Reducción del tiempo necesario para documentar hallazgos"
      ]
    },
    {
      id: 12,
      topic: "Uso de SIEM",
      text: "Respecto al uso de SIEM (por ejemplo, Wazuh o ELK) por parte del Blue Team, ¿qué práctica avanzada maximiza su efectividad en ejercicios Red vs Blue?",
      options: [
        "Configurar alertas únicamente basadas en reglas predefinidas por el fabricante",
        "Desactivar la correlación para evitar falsos positivos",
        "Desarrollar reglas de correlación específicas basadas en TTPs observadas del Red Team y marcos como MITRE ATT&CK",
        "Limitar la retención de logs a un día para reducir costos"
      ]
    }
  ],
  part2: {
    context: `Un consorcio energético multinacional administra un sistema SCADA y plataformas cloud para la gestión de distribución eléctrica en cuatro regiones: Perú (Centro de Operaciones Principal), Rusia (Centro de Respaldo y SOC global), Ucrania (Subestaciones inteligentes y redes OT de alta criticidad) y China (Plataforma de analítica e inteligencia artificial para optimización de demanda). La red está segmentada en: capa de usuarios corporativos, servicios en nube híbrida, zona desmilitarizada (DMZ) para servicios expuestos, y redes OT/SCADA en cada país, unidas mediante VPNs IPsec de alta disponibilidad.

En paralelo, un grupo APT (simulado por el Red Team) orquesta una campaña multivectorial: realiza spear-phishing contra personal de Perú, compromete credenciales privilegiadas, establece movimiento lateral hasta un servidor de salto hacia Ucrania, y lanza una simulación de ransomware que cifra parte de los servidores de historización SCADA y estaciones de ingeniería. Desde nodos en Rusia y China se observan escaneos intensivos a la DMZ y pruebas de inyección SQL contra un portal web de monitoreo, buscando pivotar a la red interna. El Blue Team en Rusia coordina la respuesta global, usando SIEM centralizado, honeypots en la DMZ, y reglas de correlación basadas en TTP observadas, siguiendo la lógica de los ejercicios descritos en la guía.`,
    questions: [
      {
        id: 1,
        title: "Diseño de red y Blue Team, NIST e ISO 27001",
        description: "Diseñe la arquitectura de red objetivo (estado deseado) para este consorcio, incorporando segmentación avanzada, controles de monitoreo y puntos de detección para el Blue Team en los cuatro países. Explique cómo esta arquitectura soporta las fases del marco NIST (Identify, Protect, Detect, Respond, Recover) y cómo se alinea con los controles de ISO 27001."
      },
      {
        id: 2,
        title: "Respuesta a incidentes, ISO 27001, NIST y ejercicios Red/Blue",
        description: "Proponga un plan de respuesta al incidente que describa paso a paso (a nivel de proceso) cómo actuarán los Blue Teams de Perú, Rusia, Ucrania y China ante el ataque descrito. Detalle la activación de políticas ISO 27001, el ciclo NIST y el uso de herramientas específicas (SIEM, honeypots, firewalls) para la contención y erradicación."
      }
    ]
  }
};
