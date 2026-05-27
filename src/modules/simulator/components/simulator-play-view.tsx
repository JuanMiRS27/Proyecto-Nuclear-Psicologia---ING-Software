"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NarrativeScene } from "@/modules/simulator/components/narrative-scene";
import { DecisionPanel } from "@/modules/simulator/components/decision-panel";
import { SimulatorToolbar } from "@/modules/simulator/components/simulator-toolbar";
import {
  EmotionalStatePanel,
  ClinicalTimeline,
  DecisionPath,
} from "@/components/design-system";
import { useSimulatorStore } from "@/store";
import { mockScenes } from "@/mocks";
import {
  getEmotionalProfile,
  getTimelineEvents,
  getDecisionPathNodes,
} from "@/lib/simulator-clinical";
import type { SimulationCase } from "@/types";
import { tokens } from "@/styles/tokens";

interface SimulatorPlayViewProps {
  caseItem: SimulationCase;
}

export function SimulatorPlayView({ caseItem }: SimulatorPlayViewProps) {
  const router = useRouter();
  const { session, isPlaying, startSession, selectOption } = useSimulatorStore();

  const scenes = mockScenes[caseItem.id] ?? [];
  const currentScene = useMemo(
    () => scenes.find((s) => s.id === session?.currentSceneId),
    [scenes, session?.currentSceneId]
  );

  const progress = useMemo(() => {
    if (!session || scenes.length === 0) return 0;
    const decisionCount = session.decisions.length;
    const estimatedTotal = Math.max(scenes.length - 1, 1);
    return Math.min(Math.round((decisionCount / estimatedTotal) * 100), 100);
  }, [session, scenes]);

  const emotionalProfile = useMemo(
    () => getEmotionalProfile(session, session?.currentSceneId),
    [session]
  );
  const timelineEvents = useMemo(
    () => getTimelineEvents(session, scenes),
    [session, scenes]
  );
  const pathNodes = useMemo(
    () => getDecisionPathNodes(session, scenes, session?.currentSceneId),
    [session, scenes]
  );

  const isComplete = currentScene?.options.length === 0;

  useEffect(() => {
    if (!isPlaying && scenes.length > 0) {
      startSession(caseItem.id, scenes[0].id);
    }
  }, [caseItem.id, isPlaying, scenes, startSession]);

  const handleSelect = (option: { id: string; nextSceneId: string }) => {
    if (!session) return;
    selectOption(session.currentSceneId, option.id, option.nextSceneId);
  };

  if (!currentScene) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="-mx-4 -mt-6 flex min-h-[calc(100vh-4rem)] flex-col bg-gradient-to-b from-muted/30 via-background to-background md:-mx-6 md:-mt-8 lg:-mx-8">
      <SimulatorToolbar
        caseTitle={caseItem.title}
        progress={isComplete ? 100 : progress}
        supportTools={currentScene.supportTools}
      />

      <div className="flex flex-1 flex-col overflow-hidden lg:flex-row">
        <aside className="hidden w-[300px] shrink-0 overflow-y-auto border-r border-border/40 bg-card/50 p-4 backdrop-blur-md lg:block xl:w-[320px]">
          <div className="space-y-4">
            <EmotionalStatePanel profile={emotionalProfile} compact />
            <ClinicalTimeline events={timelineEvents} />
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 md:p-8">
            <div className="mb-4 lg:hidden">
              <EmotionalStatePanel profile={emotionalProfile} compact />
            </div>

            {pathNodes.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-6"
              >
                <DecisionPath nodes={pathNodes} />
              </motion.div>
            )}

            <NarrativeScene scene={currentScene} />

            {isComplete && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: tokens.motion.easeOut }}
                className="glass-surface mx-auto mt-8 max-w-md p-8 text-center"
              >
                <CheckCircle2 className="mx-auto h-12 w-12 text-success" />
                <h3 className="mt-4 font-display text-xl font-semibold">Sesión completada</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Revisa tu análisis clínico y retroalimentación terapéutica
                </p>
                <div className="mt-6 flex justify-center gap-3">
                  <Button variant="outline" asChild>
                    <Link href="/simulator">
                      <ArrowLeft className="h-4 w-4" />
                      Repositorio
                    </Link>
                  </Button>
                  <Button onClick={() => router.push("/evaluation")}>Ver análisis clínico</Button>
                </div>
              </motion.div>
            )}
          </div>

          {!isComplete && (
            <DecisionPanel options={currentScene.options} onSelect={handleSelect} />
          )}
        </div>
      </div>
    </div>
  );
}
