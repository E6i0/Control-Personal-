const INITIAL_AREAS = [
  { id: "novia", name: "Novia Serratsita", basePoints: 15, defaultMinutes: 15 },
  { id: "habitacion", name: "Habitación", basePoints: 15, defaultMinutes: 15 },
  { id: "yo-sistema", name: "Yo Sistema", basePoints: 12, defaultMinutes: 15 },
  { id: "familia", name: "Familia", basePoints: 12, defaultMinutes: 20 },
  { id: "bamx", name: "BAMX Procuración", basePoints: 12, defaultMinutes: 30 },
  { id: "xi-moto", name: "Xi Moto", basePoints: 10, defaultMinutes: 20 },
  { id: "egio-progress", name: "EGIO PROGRESS", basePoints: 10, defaultMinutes: 25 },
  { id: "salud", name: "Salud", basePoints: 8, defaultMinutes: 30 },
  { id: "finanzas", name: "Finanzas", basePoints: 8, defaultMinutes: 15 },
  { id: "educacion", name: "Educación", basePoints: 5, defaultMinutes: 25 },
  { id: "marca-personal", name: "Marca Personal", basePoints: 5, defaultMinutes: 30 }
];

const MISSIONS_BY_AREA = {
  "novia": [
    "Mandar mensaje o nota de voz intencional",
    "Hacer un cumplido específico sincero",
    "Escuchar su día con atención plena sin pantallas",
    "Compartir algo que te recordó a ella",
    "Proponer un detalle o plan sencillo juntos",
    "Apoyar o validar algo que tenga en mente",
    "Tener un momento de afecto y presencia",
    "Agradecer explícitamente algo de la relación",
    "Compartir humor o un chiste interno",
    "Cerrar el día con un mensaje cálido"
  ],
  "habitacion": [
    "Hacer la cama y despejar zona de descanso",
    "Sesión exprés de 10 min en una micro-zone",
    "Recoger ropa o accesorios y poner en su lugar",
    "Dejar limpio el escritorio antes de dormir",
    "Ventilar el cuarto unos minutos",
    "Alinear objetos visibles (estantes, consola, perfumes)",
    "Sacar basura o pendientes del cuarto",
    "Preparar ropa y cosas de mañana por la noche",
    "Pasada rápida de limpieza en puntos clave",
    "Dejar la habitación en reset visual al cerrar"
  ],
  "yo-sistema": [
    "Cumplir arranque matutino sin posponer alarma",
    "Registrar puntos y hábitos del día completo",
    "Tomar al menos 1–1.5 L de agua en el día",
    "Pausa de 5 min de respiración o silencio",
    "Anotar observación o ajuste en libreta negra",
    "Aplicar cero fricción en tarea pendiente",
    "Revisar energía y enfoque a mitad del día",
    "Evitar distracciones largas en bloques clave",
    "Practicar postura consciente o autocuidado",
    "Cierre nocturno de 5 min para bajar revoluciones"
  ],
  "familia": [
    "Conversar con calma con familia cercana",
    "Llamar o escribir a familiar que no ves diario",
    "Preguntar cómo están y ofrecer ayuda práctica",
    "Compartir comida, café o charla sin prisas",
    "Escuchar consejo o historia con paciencia",
    "Resolver pendiente o traslado útil para casa",
    "Expresar gratitud directa por su apoyo",
    "Mantener tono calmado y constructivo",
    "Coordinar próxima visita o detalle",
    "Dejar gesto de cercanía antes de dormir"
  ],
  "bamx": [
    "Identificar o contactar prospecto clave",
    "Dar seguimiento puntual a propuesta abierta",
    "Avanzar en campaña de arroz y frijol",
    "Preparar mensaje o material de seguridad alimentaria",
    "Documentar avances, contactos o metas",
    "Diseñar idea para activar alianzas o donaciones",
    "Coordinar logística de charla, visita o campaña",
    "Refinar pitch de beneficio mutuo con aliados",
    "Revisar metas semanales de mayor impacto",
    "Definir siguiente paso concreto para mañana"
  ],
  "xi-moto": [
    "Revisar visualmente llantas, frenos, espejos y luces",
    "Conducir con manejo preventivo y calma",
    "Verificar nivel de combustible o autonomía",
    "Usar equipo de protección completo bien ajustado",
    "Revisar tensión, limpieza o cadena",
    "Limpiar visor, espejos o detalles estéticos",
    "Escuchar motor o ruidos nuevos a tiempo",
    "Planear ruta segura y eficiente antes de salir",
    "Estacionar en lugar seguro y asegurar bien",
    "Registrar gasto, km o nota de servicio"
  ],
  "egio-progress": [
    "Probar mejora o ajuste pequeño en PROGRESS",
    "Revisar bugs, textos o detalles visuales",
    "Hacer respaldo JSON o commit en GitHub",
    "Documentar nueva idea o regla del sistema",
    "Simplificar algo complejo o pesado de usar",
    "Verificar uso fluido en celular o reloj",
    "Pulir componente dark mode limpio",
    "Evaluar si el sistema ayuda a cumplir metas",
    "Subir actualización al repositorio",
    "Definir micro-mejora #1 para la próxima sesión"
  ],
  "salud": [
    "Completar sesión de ejercicio físico",
    "Hacer al menos 10 min de movilidad o estiramiento",
    "Priorizar comida balanceada con energía limpia",
    "Evitar excesos pesados o azúcar por la noche",
    "Respetar ventana de descanso y sueño",
    "Caminar o moverte si estuviste mucho sentado",
    "Observar métricas o señales físicas del cuerpo",
    "Cumplir rutina de higiene y cuidado diario",
    "Pausa activa para cuello, espalda u hombros",
    "Sostener versión mínima en día de baja energía"
  ],
  "finanzas": [
    "Registrar todos los gastos e ingresos del día",
    "Revisar saldos, cortes o pagos próximos",
    "Pausar compras impulsivas antes de pagar",
    "Respetar o apartar monto de ahorro/respaldo",
    "Categorizar movimientos del día",
    "Revisar comisiones o cargos recurrentes",
    "Hacer micro-revisión del presupuesto",
    "Usar crédito solo con plan claro de pago",
    "Buscar forma práctica de optimizar gasto/valor",
    "Cerrar el día con claridad financiera"
  ],
  "educacion": [
    "Leer 10–15 páginas de alto valor",
    "Practicar vocabulario, listening o speaking en inglés",
    "Tomar notas estructuradas de lo aprendido",
    "Profundizar en estrategia, finanzas o filosofía",
    "Escuchar pódcast o charla formativa con enfoque",
    "Aplicar un concepto nuevo en situación real",
    "Repasar apuntes o flashcards clave",
    "Investigar a fondo una duda del día",
    "Explicar con tus palabras un tema estudiado",
    "Guardar recurso valioso en biblioteca de estudio"
  ],
  "marca-personal": [
    "Capturar clips, ideas o notas brutas",
    "Escribir o pulir guion o hook corto",
    "Editar o avanzar en video corto (ritmo y audio)",
    "Revisar métricas o formatos de video corto",
    "Publicar o programar contenido alineado",
    "Probar variación de título o apertura (A/B hook)",
    "Cuidar coherencia visual y tonal de la marca",
    "Interactuar o responder de forma estratégica",
    "Ordenar archivos o plantillas de edición",
    "Definir mensaje central a reforzar en la marca"
  ]
};
