/* =========================================================================
   DATA — Dashboard de avance SEO · U.E. Bilingüe Educar
   -------------------------------------------------------------------------
   ESTE ES EL ÚNICO ARCHIVO QUE HAY QUE EDITAR PARA CAMBIAR CIFRAS O TEXTOS.
   Todo el dashboard se renderiza desde este objeto DATA.
   Cada bloque está comentado con la sección del reporte a la que pertenece.
   No inventar datos: si un campo falta, dejarlo vacío u omitir la fila.
   ========================================================================= */

const DATA = {

  /* ----- Encabezado / metadatos del reporte ----- */
  meta: {
    titulo: "Avance de optimización SEO",
    colegio: "U.E. Bilingüe Educar",
    periodo: "5 – 24 de julio de 2026",
    corte: "24 de julio de 2026",
    autor: "Mindsoft",
  },

  /* =========================================================
     PESTAÑA 1 — RESUMEN EJECUTIVO
     ========================================================= */

  /* ----- 1.1 KPIs (tarjetas grandes) -----
     semaforo: "verde" | "ambar" | "rojo" | "gris" (opcional)
     progreso: { actual, total } dibuja barra (opcional) */
  kpis: [
    {
      valor: "2 de 19",
      etiqueta: "Páginas optimizadas en Google",
      subtitulo: "+16 ya redactadas y listas para aplicar",
      progreso: { actual: 2, total: 19 },
    },
    {
      valor: "100%",
      etiqueta: "Tráfico orgánico de marca",
      subtitulo: "cero visitas por búsquedas locales tipo “colegio en Sangolquí” — el espacio que este proyecto viene a ocupar",
    },
    {
      valor: "~1,6 s",
      etiqueta: "Tiempo real de carga (LCP) en móvil",
      subtitulo: "en verde. El medidor reporta más por un bug ya diagnosticado",
      semaforo: "verde",
    },
    {
      valor: "1",
      etiqueta: "Error crítico de ~3 años detectado",
      subtitulo: "video de la portada servido al azar; solución lista, espera decisión del colegio",
      semaforo: "rojo",
    },
  ],

  /* ----- 1.2 Lo más importante que encontramos ----- */
  hallazgos: [
    {
      titulo: "Error de más de 3 años en la página de inicio",
      texto: "Parte de los visitantes que entran desde el celular ve el video horizontal (diseñado para computadora) recortado en pantalla vertical. Las tablets cargan las dos versiones a la vez. No es un problema de velocidad: es cómo se ve la marca.",
    },
    {
      titulo: "Enlaces rotos a “Admisiones”",
      texto: "El pie de página y la tarjeta de destacados apuntan a una página que devuelve error 404, en plena temporada de matrículas. Es pérdida de conversión directa.",
      nota: "Pendiente de una verificación final antes de intervenir.",
    },
    {
      titulo: "17 de 19 páginas son invisibles para Google",
      texto: "Sin descripción y con título genérico (“Docentes - Educar”, “Básica - Educar”). Ninguno menciona colegio, bilingüe, Sangolquí ni Valle de Los Chillos.",
    },
    {
      titulo: "El 100% del tráfico de Google es de marca",
      texto: "Nadie llega por una búsqueda local. No es un defecto: es la medida del espacio a ocupar.",
    },
  ],

  /* ----- 1.3 Lo que ya está resuelto ----- */
  resueltos: [
    "Punto de partida documentado y auditado, con fecha.",
    "Causa raíz del problema del video: cerrada con evidencia.",
    "Estructura de URLs del sitio: auditada y sana (una capa entera de trabajo que no habrá que hacer).",
    "Las dos páginas de mayor tráfico ya tienen título y descripción propios.",
    "Herramienta de análisis de comportamiento (Microsoft Clarity) instalada, con protección de datos personales de las familias activada.",
  ],

  /* ----- 1.4 Lo que necesitamos del colegio (call-to-action) ----- */
  requerimientos: {
    bloqueantes: [
      "Acceso a Google Search Console — hay 4 cambios aplicados cuyo efecto no se puede medir sin esto.",
      "Archivos originales (mp4) de los dos videos del hero — horizontal 1920×800 y vertical 1080×1350.",
      "Decisión: ¿conservar los dos formatos de video o consolidar en uno?",
      "Datos de contacto oficiales (nombre, dirección, teléfono exactos) — para datos estructurados y Google Maps.",
      "Acceso o creación del perfil de Google Business Profile.",
    ],
    ambar: [
      "Una fotografía institucional horizontal de buena calidad (previsualización al compartir en redes/WhatsApp).",
      "PDF de transporte desactualizado: reemplazarlo o retirarlo.",
    ],
    confirmaciones: [
      "¿Francés en Básica o solo Bachillerato?",
      "¿Desde qué año el Diploma Dual?",
      "¿La página de Instalaciones describe áreas deportivas?",
      "¿Qué servicios lista la página de Servicios?",
      "La página “beneficios” aparece como “TALLERES” en el menú, ¿de qué trata?",
      "¿El mandarín es parte de la oferta? (hoy solo en Instagram).",
    ],
  },

  /* ----- 1.5 Avance frente al calendario -----
     color: verde | ambar | rojo | gris */
  calendario: [
    {
      etapa: "Etapa 1 — Core Web Vitals",
      calendario: "Semanas 1-2",
      color: "ambar",
      estado: "Diagnóstico completo · ejecución parcial",
      observacion: "Optimizaciones de servidor y caché aplicadas. La intervención de mayor impacto (video del hero) espera decisión del colegio.",
    },
    {
      etapa: "Etapa 2 — Herramientas",
      calendario: "Semana 2",
      color: "ambar",
      estado: "Parcial",
      observacion: "Clarity ✅ · Plugin SEO ✅ · Search Console ❌ sin acceso · Google Business Profile pendiente del colegio.",
    },
    {
      etapa: "Etapa 3 — SEO On-Page",
      calendario: "Semanas 1-2",
      color: "verde",
      estado: "En ejecución",
      observacion: "Línea base levantada. 2 páginas aplicadas, 16 redactadas y verificadas.",
    },
    {
      etapa: "Etapa 4 — Keywords locales",
      calendario: "Semanas 3-4",
      color: "ambar",
      estado: "Inicializada",
      observacion: "Arrancada, esperando datos para implementar.",
    },
    {
      etapa: "Etapa 5 — Monitoreo y entrega",
      calendario: "Semana 4 + Mes 2",
      color: "gris",
      estado: "No iniciada",
      observacion: "Este dashboard es un avance, no el reporte final.",
    },
  ],

  /* ----- 1.6 Estado previo vs. actual ----- */
  antesDespues: [
    {
      indicador: "Páginas con descripción en Google",
      inicio: "0 de 19",
      actual: "2 de 19 (+16 listas)",
      meta: "18 de 19",
    },
    {
      indicador: "Páginas con título propio",
      inicio: "0 de 19",
      actual: "2 de 19 (+16 listas)",
      meta: "18 de 19",
    },
    {
      indicador: "Aprovechamiento del título",
      inicio: "~21 de 60 car. (65% desperdiciado)",
      actual: "52–57 car. en las aplicadas",
      meta: "45–60",
    },
    {
      indicador: "Señal geográfica en títulos",
      inicio: "Cero",
      actual: "Presente en las aplicadas",
      meta: "Todas",
    },
    {
      indicador: "Estructura de URLs (canónicas)",
      inicio: "Sin auditar",
      actual: "18 de 18 correctas ✅",
      meta: "Mantener",
    },
    {
      indicador: "URLs rotas en navegación",
      inicio: "Sin auditar",
      actual: "1 detectada 🔴",
      meta: "0",
    },
    {
      indicador: "Página de inicio con H1",
      inicio: "No",
      actual: "No — corrección preparada",
      meta: "1 por página",
    },
  ],

  /* =========================================================
     PESTAÑA 2 — DETALLE TÉCNICO
     ========================================================= */

  /* ----- 2.1 Medición PageSpeed / Lighthouse -----
     Cada fila: metrica, valor (medido/simulado), real (lectura real), meta.
     estado: verde | ambar | rojo | null  (colorea la fila cuando aplica) */
  psiMobile: {
    contexto: "Móvil · 24-jul-2026 · benchmarkIndex 1320 · estado servido: peor de tres (video horizontal, 2 reproductores)",
    filas: [
      { metrica: "Performance", valor: "55", real: "dentro del rango real 53–75", meta: "85+", simulado: true },
      { metrica: "LCP", valor: "20,0 s", real: "~1,6 s real ✅ (ver desglose 2.2)", meta: "< 2,5 s", simulado: true, estado: "verde" },
      { metrica: "FCP", valor: "11,4 s", real: "~2,3 s real", meta: "< 1,8 s", simulado: true },
      { metrica: "TBT", valor: "80 ms", real: "✅", meta: "< 200 ms", estado: "verde" },
      { metrica: "CLS", valor: "0,056", real: "outlier de esta corrida; mediana 0,00 ✅", meta: "< 0,1" },
      { metrica: "Speed Index", valor: "11,4 s", real: "artefacto", meta: "< 3,4 s", simulado: true },
      { metrica: "Peso total", valor: "2.985 KiB", real: "modo doble-carga; con 1 reproductor ~1.980 KiB", meta: "reducir ~1 MB" },
      { metrica: "Accesibilidad", valor: "81", real: "—", meta: "—" },
      { metrica: "Prácticas recomendadas", valor: "73", real: "—", meta: "—" },
      { metrica: "SEO (Lighthouse)", valor: "92", real: "—", meta: "—" },
    ],
  },

  psiDesktop: {
    contexto: "Escritorio · 24-jul-2026 · benchmarkIndex 463",
    filas: [
      { metrica: "Performance", valor: "89", real: "✅ (BI bajo; el sitio oscila 58–96 según la máquina asignada)", meta: "85+", estado: "verde" },
      { metrica: "LCP", valor: "1,2 s", real: "✅", meta: "< 2,5 s", estado: "verde" },
      { metrica: "FCP", valor: "0,6 s", real: "✅", meta: "< 1,8 s", estado: "verde" },
      { metrica: "TBT", valor: "210 ms", real: "borde", meta: "< 200 ms", estado: "ambar" },
      { metrica: "CLS", valor: "0,000", real: "✅", meta: "< 0,1", estado: "verde" },
      { metrica: "Speed Index", valor: "1,3 s", real: "✅", meta: "< 3,4 s", estado: "verde" },
      { metrica: "Peso total", valor: "2.068 KiB", real: "—", meta: "—" },
      { metrica: "Accesibilidad", valor: "85", real: "—", meta: "—" },
      { metrica: "SEO (Lighthouse)", valor: "92", real: "—", meta: "—" },
    ],
  },

  notaPsi: "Una sola corrida por dispositivo (24-jul). El puntaje móvil varía entre 53 y 75 entre mediciones por un bug del sitio y por la variabilidad de la infraestructura de Google (benchmarkIndex, que cambia hasta 3× entre corridas y mueve el puntaje ±20 puntos en escritorio). El protocolo del proyecto exige 8 corridas móviles con registro de benchmarkIndex, nº de reproductores, ID del video servido y peso; las mediciones adicionales se tomarán con esa metodología. Las cifras de las auditorías (bytes, nº de embeds, desglose de LCP) sí son deterministas y se usan sin reservas.",

  /* ----- 2.2 Por qué el LCP de 20 s no es real (lcp-breakdown) ----- */
  lcpBreakdown: {
    filas: [
      { corrida: "2 reproductores", ttfb: "18 ms", loadDelay: "92 ms", loadDuration: "443 ms", renderDelay: "1.739 ms", totalReal: "2,3 s", reportado: "18,8 s" },
      { corrida: "1 reproductor", ttfb: "4 ms", loadDelay: "470 ms", loadDuration: "999 ms", renderDelay: "122 ms", totalReal: "1,6 s", reportado: "6,7 s" },
      { corrida: "1 reproductor", ttfb: "4 ms", loadDelay: "629 ms", loadDuration: "324 ms", renderDelay: "563 ms", totalReal: "1,5 s", reportado: "5,8 s" },
      { corrida: "1 reproductor", ttfb: "4 ms", loadDelay: "667 ms", loadDuration: "298 ms", renderDelay: "611 ms", totalReal: "1,6 s", reportado: "5,2 s" },
    ],
    texto: "Con doble reproductor, el render delay era el 76% del LCP (hilo principal ocupado con dos base.js); con un solo reproductor cae a 122 ms. El LCP real siempre estuvo entre 1,5 y 2,3 s — en verde.",
  },

  /* ----- 2.3 Distribución bimodal del puntaje móvil ----- */
  bimodal: {
    filas: [
      { estado: "Hero móvil correcto", sirve: "video vertical q5w9DL2, 1 reproductor", perf: "67–75", peso: "~1.960–1.981 KiB", frecuencia: "~36%" },
      { estado: "Hero escritorio desde caché", sirve: "video horizontal 0tUMbth, 1 reproductor", perf: "62–69", peso: "~1.978 KiB", frecuencia: "~18%" },
      { estado: "Hero escritorio + doble carga", sirve: "0tUMbth, 2 reproductores", perf: "53–55", peso: "~2.786–2.993 KiB", frecuencia: "~45%" },
    ],
    nota: "Frecuencias sobre 11 corridas del 16-jul, muestra pequeña (orden de magnitud). Mediana de las corridas de 1 reproductor: 69 (rango 62–75). La corrida del 24-jul cayó en la fila de doble carga.",
  },

  /* ----- 2.4 Causa raíz del hero ----- */
  causaRaiz: {
    puntos: [
      "El layout tiene dos secciones Hero mutuamente excluyentes, resueltas en el servidor por dispositivo (YOOessentials Access Conditions). PHP lo resuelve bien: 8 de 8 renders frescos correctos.",
      "El caché de SiteGround guarda el HTML sin Vary: User-Agent y sirve la misma copia a todos. Cuál queda guardada depende de quién pidió primero.",
      "Headers que lo confirman: vary: Accept-Encoding / vary: accept,content-type (sin Vary: User-Agent, sin Vary: Cookie) · x-cache-enabled: True · sg-f-cache: HIT.",
      "Bug adicional determinista: ambas listas de devices incluyen tablet → las tablets renderizan las dos Hero (~2 MB, dos reproductores apilados). Pendiente de verificar en dispositivo real.",
    ],
    opciones: [
      { opcion: "A", que: "Caché separada por dispositivo / Vary por UA en SG Speed Optimizer", costo: "Bajo", arregla: "Solo el sorteo del hero. Revisar primero: es gratis." },
      { opcion: "B", que: "Excluir la portada del caché dinámico", costo: "Bajo", arregla: "El sorteo, a costa del TTFB de 2–10 ms en la página más visitada. Mal negocio." },
      { opcion: "C", que: "Eliminar el split por dispositivo: una sola Hero, video self-hosted (<video autoplay muted loop playsinline> + póster WebP), responsive por CSS", costo: "Medio", arregla: "Todo: el sorteo, el bug de tablet, ~1–2 MB de YouTube, la carrera de scripts, y deja un LCP controlable.", recomendada: true },
    ],
  },

  /* ----- 2.5 Peso de terceros ----- */
  terceros: "En la corrida del 24-jul: YouTube sumó 1.924 KiB (dos reproductores). Con un solo reproductor, los terceros son ~1.353 KiB de ~1.979 KiB (68% del peso). Con doble carga, ~2.419 KiB de ~2.993 KiB (81%). Desglose típico: YouTube ~976 KiB (1 player) · Google Tag Manager + gtag ~488 KiB · Facebook Pixel ~102 KiB.",

  /* ----- 2.6 Línea base on-page (19 URLs) -----
     titulo/meta: "ok" (✅ personalizado/presente) | "bad" (🔴 plantilla/ausente/404) */
  onPage: [
    { url: "/", titulo: "ok", tituloTxt: "personalizado", car: "57", meta: "ok", metaTxt: "139", canonica: "autorreferencial" },
    { url: "/oferta-academica/", titulo: "ok", tituloTxt: "personalizado", car: "52", meta: "ok", metaTxt: "139", canonica: "autorreferencial" },
    { url: "/nosotros/", titulo: "bad", tituloTxt: "plantilla", car: "17", meta: "bad", metaTxt: "ausente", canonica: "autorreferencial" },
    { url: "/docentes/", titulo: "bad", tituloTxt: "plantilla", car: "17", meta: "bad", metaTxt: "ausente", canonica: "autorreferencial" },
    { url: "/instalaciones/", titulo: "bad", tituloTxt: "plantilla", car: "22", meta: "bad", metaTxt: "ausente", canonica: "autorreferencial" },
    { url: "/alumni-ex-alumnos/", titulo: "bad", tituloTxt: "plantilla", car: "28", meta: "bad", metaTxt: "ausente", canonica: "autorreferencial" },
    { url: "/reglamentos/", titulo: "bad", tituloTxt: "plantilla", car: "20", meta: "bad", metaTxt: "ausente", canonica: "autorreferencial" },
    { url: "/edubaby/", titulo: "bad", tituloTxt: "plantilla", car: "16", meta: "bad", metaTxt: "ausente", canonica: "autorreferencial" },
    { url: "/basica/", titulo: "bad", tituloTxt: "plantilla", car: "15", meta: "bad", metaTxt: "ausente", canonica: "autorreferencial" },
    { url: "/bachillerato/", titulo: "bad", tituloTxt: "plantilla", car: "21", meta: "bad", metaTxt: "ausente", canonica: "autorreferencial" },
    { url: "/alianzas-estrategicas/", titulo: "bad", tituloTxt: "plantilla", car: "30", meta: "bad", metaTxt: "ausente", canonica: "autorreferencial" },
    { url: "/beneficios/", titulo: "bad", tituloTxt: "plantilla", car: "19", meta: "bad", metaTxt: "ausente", canonica: "autorreferencial" },
    { url: "/diploma-dual-2/", titulo: "bad", tituloTxt: "plantilla", car: "21", meta: "bad", metaTxt: "ausente", canonica: "autorreferencial" },
    { url: "/servicios/", titulo: "bad", tituloTxt: "plantilla", car: "18", meta: "bad", metaTxt: "ausente", canonica: "autorreferencial" },
    { url: "/calendario-2/", titulo: "bad", tituloTxt: "plantilla", car: "19", meta: "bad", metaTxt: "ausente", canonica: "autorreferencial" },
    { url: "/admisiones-educar/", titulo: "bad", tituloTxt: "plantilla", car: "19", meta: "bad", metaTxt: "ausente", canonica: "autorreferencial" },
    { url: "/admisiones-2/", titulo: "bad", tituloTxt: "404", car: "—", meta: "bad", metaTxt: "ausente", canonica: "none" },
    { url: "/contactanos/", titulo: "bad", tituloTxt: "plantilla", car: "20", meta: "bad", metaTxt: "ausente", canonica: "autorreferencial" },
    { url: "/trabaja-con-nosotros/", titulo: "bad", tituloTxt: "plantilla", car: "29", meta: "bad", metaTxt: "ausente", canonica: "autorreferencial" },
    { url: "/cursos/", titulo: "bad", tituloTxt: "plantilla", car: "15", meta: "bad", metaTxt: "ausente", canonica: "autorreferencial" },
  ],

  onPageResumen: "2/19 con meta (10,5%) · 2/19 con título propio (10,5%) · media de título en las de plantilla ~21/60 car. · 18/18 canónicas vivas correctas ✅ · 1 URL rota enlazada desde navegación.",

  onPageMetodologia: "Metodología: script propio sobre HTML servido con cache-buster, UA genérico, 24-jul. ✅ = personalizado/presente · 🔴 = plantilla/ausente.",

  /* ----- 2.7 Registro de cambios aplicados en producción ----- */
  cambios: [
    { fecha: "22-jul", elemento: "Microsoft Clarity", que: "Enmascaramiento estricto" },
    { fecha: "23-jul", elemento: "/oferta-academica/", que: "Título + meta" },
    { fecha: "23-jul", elemento: "/", que: "Título + meta" },
    { fecha: "24-jul", elemento: "/", que: "Meta: restaurado “2026-2027” (139 car.)" },
    { fecha: "24-jul", elemento: "/ y /oferta-academica/", que: "Títulos a texto literal, separador “-”" },
    { fecha: "24-jul", elemento: "WPCode", que: "Retirado snippet PHP muerto (x-default)" },
  ],

  /* ----- 2.8 Cambios pendientes de medición (esperan Search Console) ----- */
  pendientes: [
    { cambio: "Meta /oferta-academica/", metrica: "CTR desde 1,64%", donde: "GSC → Rendimiento", plazo: "3–4 sem" },
    { cambio: "Título + meta /", metrica: "CTR desde 4,52%", donde: "GSC", plazo: "4–6 sem" },
    { cambio: "Meta / con “2026-2027”", metrica: "CTR (ventana reinicia 24-jul)", donde: "GSC", plazo: "4–6 sem" },
    { cambio: "Desaparición del “+0” en snippet", metrica: "Snippet en Google", donde: "site:educar.edu.ec", plazo: "1–2 sem" },
  ],

  /* ----- 2.9 Entorno técnico confirmado ----- */
  entorno: [
    { elemento: "Hosting", valor: "SiteGround", nota: "TTFB 2–10 ms — servidor sano, no es el cuello" },
    { elemento: "Caché", valor: "SG dynamic/proxy", nota: "Vary solo por Accept-Encoding. Causa raíz del hero" },
    { elemento: "Tema", valor: "YOOtheme Pro 4.5.33", nota: "Imprime uikit/theme.js fuera del enqueue de WP" },
    { elemento: "Builder", valor: "YOOtheme Pro Builder", nota: "—" },
    { elemento: "YOOessentials", valor: "2.4.12", nota: "Access Conditions por dispositivo. Funciona bien" },
    { elemento: "Multilingüe", valor: "Polylang", nota: "No documentado hasta el 17-jul. Idiomas activos: pendiente" },
    { elemento: "Plugin SEO", valor: "Yoast SEO v28", nota: "Decisión cerrada: se mantiene" },
    { elemento: "Optimización", valor: "SG Speed Optimizer v7.8.0", nota: "Toggles de Portada aplicados. Media/Environment congelados" },
    { elemento: "Backup", valor: "All In One WP Migration", nota: "Descargado y confirmado en local" },
    { elemento: "Seguridad", valor: "Wordfence + SG Security", nota: "Duplicados — auditar" },
    { elemento: "Popups", valor: "Popup Builder (sgpb-4335)", nota: "Es el elemento LCP en móvil y escritorio" },
    { elemento: "Tracking", valor: "GTM + Facebook Pixel", nota: "~377–450 KB. Pendiente diferir" },
    { elemento: "Portada", valor: "page_on_front = “Inicio” (ID 1)", nota: "Layout modificado por última vez: 2023-09-21" },
  ],

  /* ----- 2.10 Hipótesis abiertas ----- */
  hipotesis: [
    "La URL exacta que enlazan el footer y la tarjeta DESTACADOS. El 404 prueba que esa cadena no resuelve, no que sea la enlazada. Verificar contra el HTML servido antes de tocar nada.",
    "Coexistencia de ≥2 entradas de caché (móvil y escritorio recibieron HTML distinto en la misma ventana). No cambia la causa raíz ni el arreglo.",
    "Defer de jQuery: inconcluso, confundido por benchmarkIndex. Exclusión restaurada como estado conocido-estable.",
    "Error 403 en admin-ajax.php: no reproducido en 22 corridas del 16-jul. Verificar antes de cerrar; no parchear a ciegas.",
    "Semáforo de Yoast marcando larga una meta de 149 car. Time-box aplicado, impacto bajo.",
    "Ancla #codigo del menú de Nosotros: comprobar que existe el id en el destino tras el 301.",
  ],
};
