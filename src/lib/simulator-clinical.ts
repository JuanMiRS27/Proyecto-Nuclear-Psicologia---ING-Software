import type { SimulationSession, Scene, DialogueOption } from "@/types";

export interface EmotionalProfile {
  anxiety: number;
  stability: number;
  therapeuticAlliance: number;
  riskLevel: number;
  emotionalTension: number;
}

export interface TimelineEvent {
  id: string;
  label: string;
  description: string;
  type: "decision" | "milestone" | "shift";
  timestamp: string;
}

export interface DecisionPathNode {
  id: string;
  label: string;
  category?: DialogueOption["category"];
  isActive?: boolean;
  isCurrent?: boolean;
}

const categoryLabels: Record<string, string> = {
  explore: "Exploración emocional",
  assess: "Evaluación clínica",
  intervene: "Intervención terapéutica",
  close: "Cierre de sesión",
};

export function getEmotionalProfile(
  session: SimulationSession | null,
  sceneId?: string
): EmotionalProfile {
  const n = session?.decisions.length ?? 0;
  const sceneFactor = sceneId?.includes("crisis") ? 15 : sceneId?.includes("2a") ? -5 : 0;

  return {
    anxiety: Math.min(35 + n * 9 + sceneFactor, 92),
    stability: Math.max(78 - n * 6 + sceneFactor, 28),
    therapeuticAlliance: Math.min(48 + n * 11, 94),
    riskLevel: Math.min(22 + n * 8 + (sceneFactor > 0 ? 12 : 0), 88),
    emotionalTension: Math.min(28 + n * 10, 85),
  };
}

export function getTimelineEvents(
  session: SimulationSession | null,
  scenes: Scene[]
): TimelineEvent[] {
  if (!session) return [];

  const events: TimelineEvent[] = [
    {
      id: "start",
      label: "Inicio de sesión",
      description: "Apertura del expediente clínico",
      type: "milestone",
      timestamp: session.startedAt,
    },
  ];

  session.decisions.forEach((d, i) => {
    const scene = scenes.find((s) => s.id === d.sceneId);
    const opt = scene?.options.find((o) => o.id === d.optionId);
    events.push({
      id: d.optionId,
      label: opt?.label ?? `Intervención ${i + 1}`,
      description: categoryLabels[opt?.category ?? ""] ?? "Momento narrativo",
      type: i > 0 && i % 2 === 0 ? "shift" : "decision",
      timestamp: d.timestamp,
    });
  });

  return events;
}

export function getDecisionPathNodes(
  session: SimulationSession | null,
  scenes: Scene[],
  currentSceneId?: string
): DecisionPathNode[] {
  if (!session) return [];

  const nodes: DecisionPathNode[] = session.decisions.map((d, i) => {
    const scene = scenes.find((s) => s.id === d.sceneId);
    const opt = scene?.options.find((o) => o.id === d.optionId);
    return {
      id: d.optionId,
      label: opt?.label ?? `Paso ${i + 1}`,
      category: opt?.category,
      isActive: true,
      isCurrent: false,
    };
  });

  if (currentSceneId) {
    nodes.push({
      id: "current",
      label: "Momento presente",
      isActive: true,
      isCurrent: true,
    });
  }

  return nodes;
}
