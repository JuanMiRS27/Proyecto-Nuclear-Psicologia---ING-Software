import type { SimulationCase, Scene, EvaluationResult, Student, Group, Assignment, DashboardStat } from "@/types";

export const mockCases: SimulationCase[] = [
  {
    id: "case-anxiety-001",
    title: "Ansiedad generalizada en contexto universitario",
    description:
      "Paciente de 22 años presenta síntomas de ansiedad relacionados con exámenes finales, dificultades de concentración y tensión muscular persistente.",
    category: "Trastornos de ansiedad",
    difficulty: "intermediate",
    durationMinutes: 45,
    status: "in_progress",
    progress: 35,
    tags: ["ansiedad", "universidad", "TCC"],
    learningObjectives: [
      "Identificar manifestaciones somáticas de ansiedad",
      "Aplicar técnicas de exploración emocional",
      "Evaluar factores estresores académicos",
    ],
  },
  {
    id: "case-depression-002",
    title: "Episodio depresivo leve post-duelo",
    description:
      "Adulto de 35 años refiere tristeza persistente tras pérdida reciente, anhedonia parcial y alteraciones del sueño.",
    category: "Estados depresivos",
    difficulty: "advanced",
    durationMinutes: 60,
    status: "not_started",
    progress: 0,
    tags: ["depresión", "duelo", "evaluación clínica"],
    learningObjectives: [
      "Diferenciar duelo normativo de episodio depresivo",
      "Explorar red de apoyo social",
      "Identificar señales de riesgo",
    ],
  },
  {
    id: "case-crisis-003",
    title: "Intervención en crisis suicida",
    description:
      "Evaluación de riesgo en paciente con ideación pasiva, historial de intentos previos y desarticulación del sistema de apoyo.",
    category: "Intervención en crisis",
    difficulty: "advanced",
    durationMinutes: 50,
    status: "completed",
    progress: 100,
    tags: ["crisis", "riesgo suicida", "protocolo"],
    learningObjectives: [
      "Aplicar protocolo de evaluación de riesgo",
      "Establecer contención emocional",
      "Activar red de contención institucional",
    ],
  },
  {
    id: "case-family-004",
    title: "Conflicto familiar y comunicación disfuncional",
    description:
      "Sesión con adolescente de 16 años que presenta conductas de evitación y distanciamiento familiar progresivo.",
    category: "Dinámica familiar",
    difficulty: "basic",
    durationMinutes: 40,
    status: "not_started",
    progress: 0,
    tags: ["familia", "adolescencia", "comunicación"],
    learningObjectives: [
      "Explorar patrones de comunicación familiar",
      "Identificar roles disfuncionales",
      "Promover escucha activa",
    ],
  },
];

export const mockScenes: Record<string, Scene[]> = {
  "case-anxiety-001": [
    {
      id: "scene-1",
      title: "Primera consulta",
      setting: "Consultorio universitario — Sesión inicial",
      narrative:
        "He tenido problemas de ansiedad últimamente. Siento que no puedo concentrarme para estudiar y me duele el pecho cuando pienso en los exámenes finales. Duermo mal y me despierto con la sensación de que algo malo va a pasar.",
      speaker: "María González",
      speakerRole: "patient",
      supportTools: ["Escala GAD-7", "Registro de pensamientos", "Guía de entrevista clínica"],
      options: [
        {
          id: "opt-1a",
          label: "Explorar emociones",
          description: "Profundizar en la experiencia emocional y somática",
          nextSceneId: "scene-2a",
          category: "explore",
        },
        {
          id: "opt-1b",
          label: "Preguntar antecedentes",
          description: "Indagar historial académico y personal",
          nextSceneId: "scene-2b",
          category: "assess",
        },
        {
          id: "opt-1c",
          label: "Recomendar técnica",
          description: "Introducir estrategia de regulación inmediata",
          nextSceneId: "scene-2c",
          category: "intervene",
        },
        {
          id: "opt-1d",
          label: "Finalizar sesión",
          description: "Cerrar la consulta prematuramente",
          nextSceneId: "scene-end-premature",
          category: "close",
        },
      ],
    },
    {
      id: "scene-2a",
      title: "Exploración emocional",
      setting: "Consultorio universitario — Profundización",
      narrative:
        "Cuando me siento así, es como si todo se acumulara. Primero es el miedo a reprobar, luego la culpa por no haber estudiado lo suficiente, y al final siento que no voy a poder con todo esto.",
      speaker: "María González",
      speakerRole: "patient",
      options: [
        {
          id: "opt-2a-1",
          label: "Validar emociones",
          description: "Reconocer y normalizar la experiencia",
          nextSceneId: "scene-3",
          category: "explore",
        },
        {
          id: "opt-2a-2",
          label: "Identificar pensamientos automáticos",
          description: "Explorar cogniciones asociadas",
          nextSceneId: "scene-3",
          category: "assess",
        },
        {
          id: "opt-2a-3",
          label: "Proponer plan de estudio",
          description: "Derivar hacia solución práctica",
          nextSceneId: "scene-3",
          category: "intervene",
        },
      ],
    },
    {
      id: "scene-2b",
      title: "Exploración de antecedentes",
      setting: "Consultorio universitario — Anamnesis",
      narrative:
        "Siempre fui buena estudiante, pero este semestre todo cambió. Mis padres esperan que saque las mejores notas y siento mucha presión. Además, dejé de ver a mis amigos porque no tengo tiempo.",
      speaker: "María González",
      speakerRole: "patient",
      options: [
        {
          id: "opt-2b-1",
          label: "Explorar presión familiar",
          nextSceneId: "scene-3",
          category: "explore",
        },
        {
          id: "opt-2b-2",
          label: "Evaluar aislamiento social",
          nextSceneId: "scene-3",
          category: "assess",
        },
      ],
    },
    {
      id: "scene-2c",
      title: "Intervención temprana",
      setting: "Consultorio universitario",
      narrative:
        "Entiendo que quiera ayudarme rápido, pero siento que no me escuchó del todo. ¿Podemos hablar más de lo que siento antes de las técnicas?",
      speaker: "María González",
      speakerRole: "patient",
      options: [
        {
          id: "opt-2c-1",
          label: "Retomar exploración emocional",
          nextSceneId: "scene-2a",
          category: "explore",
        },
        {
          id: "opt-2c-2",
          label: "Explicar importancia de la escucha",
          nextSceneId: "scene-3",
          category: "intervene",
        },
      ],
    },
    {
      id: "scene-3",
      title: "Cierre de sesión",
      setting: "Consultorio universitario — Síntesis",
      narrative:
        "Me siento un poco más comprendida. Creo que necesito aprender a manejar esta presión sin sentir que todo depende de un solo examen.",
      speaker: "María González",
      speakerRole: "patient",
      options: [
        {
          id: "opt-3-1",
          label: "Acordar plan terapéutico",
          nextSceneId: "scene-end-success",
          category: "intervene",
        },
        {
          id: "opt-3-2",
          label: "Programar próxima sesión",
          nextSceneId: "scene-end-success",
          category: "close",
        },
      ],
    },
    {
      id: "scene-end-success",
      title: "Sesión completada",
      setting: "Resumen clínico",
      narrative:
        "Has completado la simulación. Tu enfoque priorizó la contención emocional y la exploración de factores estresores, alineándose con buenas prácticas en intervención psicológica universitaria.",
      speaker: "Supervisor clínico",
      speakerRole: "supervisor",
      options: [],
    },
    {
      id: "scene-end-premature",
      title: "Sesión finalizada prematuramente",
      setting: "Resumen clínico",
      narrative:
        "La sesión fue cerrada antes de completar la evaluación. En contextos de ansiedad, es fundamental permitir que el paciente exprese su experiencia antes de concluir.",
      speaker: "Supervisor clínico",
      speakerRole: "supervisor",
      options: [],
    },
  ],
};

export const mockEvaluationResults: EvaluationResult[] = [
  {
    id: "eval-001",
    caseId: "case-crisis-003",
    caseTitle: "Intervención en crisis suicida",
    studentName: "Ana Martínez",
    completedAt: "2026-05-20T14:30:00",
    score: 87,
    metrics: [
      { id: "m1", label: "Empatía clínica", value: 90, maxValue: 100, description: "Capacidad de validación emocional" },
      { id: "m2", label: "Evaluación de riesgo", value: 85, maxValue: 100, description: "Aplicación de protocolo" },
      { id: "m3", label: "Toma de decisiones", value: 82, maxValue: 100, description: "Coherencia con evidencia" },
      { id: "m4", label: "Comunicación terapéutica", value: 91, maxValue: 100, description: "Claridad y contención" },
    ],
    feedback: [
      "Excelente manejo de la contención emocional inicial",
      "Considera profundizar en la evaluación de factores protectores",
    ],
    strengths: ["Validación empática", "Uso de protocolo", "Comunicación clara"],
    improvements: ["Exploración de red de apoyo", "Plan de seguimiento"],
  },
  {
    id: "eval-002",
    caseId: "case-anxiety-001",
    caseTitle: "Ansiedad generalizada en contexto universitario",
    studentName: "Ana Martínez",
    completedAt: "2026-05-18T10:15:00",
    score: 74,
    metrics: [
      { id: "m1", label: "Empatía clínica", value: 78, maxValue: 100, description: "Capacidad de validación emocional" },
      { id: "m2", label: "Exploración clínica", value: 72, maxValue: 100, description: "Profundidad de indagación" },
      { id: "m3", label: "Toma de decisiones", value: 70, maxValue: 100, description: "Coherencia con evidencia" },
      { id: "m4", label: "Comunicación terapéutica", value: 76, maxValue: 100, description: "Claridad y contención" },
    ],
    feedback: [
      "Buen inicio de la entrevista clínica",
      "Se recomienda evitar intervenciones prematuras",
    ],
    strengths: ["Escucha activa", "Exploración de antecedentes"],
    improvements: ["Timing de intervenciones", "Validación emocional"],
  },
];

export const mockStudents: Student[] = [
  { id: "s1", name: "Ana Martínez", email: "ana.martinez@uni.edu", group: "Grupo A — TCC", progress: 78, casesCompleted: 3, lastActivity: "2026-05-20", status: "active" },
  { id: "s2", name: "Carlos Ruiz", email: "carlos.ruiz@uni.edu", group: "Grupo A — TCC", progress: 45, casesCompleted: 1, lastActivity: "2026-05-19", status: "at_risk" },
  { id: "s3", name: "Laura Vega", email: "laura.vega@uni.edu", group: "Grupo B — Clínica", progress: 92, casesCompleted: 4, lastActivity: "2026-05-21", status: "active" },
  { id: "s4", name: "Diego Morales", email: "diego.morales@uni.edu", group: "Grupo B — Clínica", progress: 23, casesCompleted: 0, lastActivity: "2026-05-10", status: "inactive" },
];

export const mockGroups: Group[] = [
  { id: "g1", name: "Grupo A — TCC", studentsCount: 24, activeCases: 2, averageProgress: 68, semester: "2026-1" },
  { id: "g2", name: "Grupo B — Clínica", studentsCount: 18, activeCases: 3, averageProgress: 74, semester: "2026-1" },
  { id: "g3", name: "Grupo C — Crisis", studentsCount: 15, activeCases: 1, averageProgress: 55, semester: "2026-1" },
];

export const mockAssignments: Assignment[] = [
  { id: "a1", title: "Simulación de ansiedad — Semana 4", caseId: "case-anxiety-001", caseTitle: "Ansiedad generalizada", groupId: "g1", groupName: "Grupo A — TCC", dueDate: "2026-05-30", completionRate: 62 },
  { id: "a2", title: "Protocolo de crisis — Evaluación", caseId: "case-crisis-003", caseTitle: "Intervención en crisis", groupId: "g3", groupName: "Grupo C — Crisis", dueDate: "2026-06-05", completionRate: 40 },
];

export const mockDashboardStats: DashboardStat[] = [
  { label: "Casos completados", value: 12, change: "+3 este mes", trend: "up" },
  { label: "Promedio de evaluación", value: "81%", change: "+5%", trend: "up" },
  { label: "Tiempo de práctica", value: "18h", change: "Estable", trend: "neutral" },
  { label: "Casos en progreso", value: 2, change: "1 pendiente", trend: "neutral" },
];

export const mockTeacherStats: DashboardStat[] = [
  { label: "Estudiantes activos", value: 57, change: "+4", trend: "up" },
  { label: "Promedio grupal", value: "72%", change: "+2%", trend: "up" },
  { label: "Asignaciones activas", value: 5, change: "2 por vencer", trend: "neutral" },
  { label: "Estudiantes en riesgo", value: 3, change: "Requieren seguimiento", trend: "down" },
];

export const mockAdminStats: DashboardStat[] = [
  { label: "Usuarios registrados", value: 342, change: "+28", trend: "up" },
  { label: "Instituciones", value: 4, change: "Estable", trend: "neutral" },
  { label: "Casos publicados", value: 18, change: "+2", trend: "up" },
  { label: "Sesiones este mes", value: 1240, change: "+15%", trend: "up" },
];
