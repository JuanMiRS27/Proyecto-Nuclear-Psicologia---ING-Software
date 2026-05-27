"use client";

import Link from "next/link";
import { use } from "react";
import { ArrowLeft, Clock, Play, Target, Stethoscope } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  HeroSection,
  Surface,
  SectionHeader,
  PageLoading,
} from "@/components/design-system";
import { useCase } from "@/hooks/use-data";

interface CaseDetailPageProps {
  params: Promise<{ caseId: string }>;
}

const difficultyLabels = {
  basic: "Básico",
  intermediate: "Intermedio",
  advanced: "Avanzado",
};

export default function CaseDetailPage({ params }: CaseDetailPageProps) {
  const { caseId } = use(params);
  const { data: caseItem, isLoading } = useCase(caseId);

  if (isLoading) return <PageLoading />;

  if (!caseItem) {
    return (
      <Surface variant="muted" className="py-16 text-center text-muted-foreground">
        Caso no encontrado
      </Surface>
    );
  }

  return (
    <div className="space-y-8">
      <Button asChild variant="ghost" size="sm" className="-ml-2">
        <Link href="/simulator">
          <ArrowLeft className="h-4 w-4" />
          Volver al catálogo
        </Link>
      </Button>

      <HeroSection
        eyebrow="Expediente clínico"
        title={caseItem.title}
        description={caseItem.description}
        action={
          <Button asChild size="lg">
            <Link href={`/simulator/${caseId}/play`}>
              <Play className="h-4 w-4" />
              {caseItem.status === "in_progress" ? "Continuar simulación" : "Iniciar simulación"}
            </Link>
          </Button>
        }
        aside={
          <div className="flex items-center gap-3 rounded-xl border border-border/50 bg-background/60 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Stethoscope className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Categoría clínica</p>
              <p className="font-medium">{caseItem.category}</p>
            </div>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Surface className="lg:col-span-2">
          <SectionHeader title="Objetivos de aprendizaje" />
          <ul className="mt-4 space-y-3">
            {caseItem.learningObjectives.map((obj) => (
              <li key={obj} className="flex items-start gap-3 text-sm">
                <Target className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </Surface>

        <Surface>
          <SectionHeader title="Ficha del caso" />
          <dl className="mt-4 space-y-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Dificultad</dt>
              <dd>
                <Badge
                  variant={
                    caseItem.difficulty === "advanced"
                      ? "destructive"
                      : caseItem.difficulty === "intermediate"
                        ? "warning"
                        : "success"
                  }
                >
                  {difficultyLabels[caseItem.difficulty]}
                </Badge>
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Duración</dt>
              <dd className="flex items-center gap-1 font-medium">
                <Clock className="h-3.5 w-3.5" />
                {caseItem.durationMinutes} min
              </dd>
            </div>
            {caseItem.progress > 0 && (
              <div>
                <div className="mb-2 flex justify-between">
                  <dt className="text-muted-foreground">Progreso</dt>
                  <dd className="font-medium tabular-nums">{caseItem.progress}%</dd>
                </div>
                <Progress value={caseItem.progress} className="h-2" />
              </div>
            )}
          </dl>
          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/50 pt-4">
            {caseItem.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-[10px] font-normal">
                {tag}
              </Badge>
            ))}
          </div>
        </Surface>
      </div>
    </div>
  );
}
