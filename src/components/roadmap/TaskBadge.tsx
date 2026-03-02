// ============================================================
// TaskBadge — Badge de tâche avec support dark/light
// ============================================================

import { Task, TASK_TYPE_CONFIG } from "@/data/roadmap";
import { cn } from "@/lib/utils";
import { Zap, Clock } from "lucide-react";

interface TaskBadgeProps {
  task: Task;
}

export function TaskBadge({ task }: TaskBadgeProps) {
  const config = TASK_TYPE_CONFIG[task.type];

  return (
    <div
      className={cn(
        "flex items-start justify-between gap-3 rounded-lg border px-3 py-2.5",
        "transition-all duration-150 hover:brightness-110",
        // La classe bg gère dark — en light on override via style inline
        task.critical ? "border-l-[3px] border-l-red-500" : ""
      )}
      style={{
        background: `${config.color}0D`,
        borderColor: task.critical ? undefined : `${config.color}25`,
      }}
    >
      {/* Icône critique + label */}
      <div className="flex items-start gap-2 flex-1 min-w-0">
        {task.critical && (
          <Zap
            size={12}
            className="text-red-400 mt-[3px] shrink-0 fill-red-400"
            aria-label="Tâche critique"
          />
        )}
        <span
          className="text-[13px] leading-snug font-mono"
          style={{ color: config.color }}
        >
          {task.label}
        </span>
      </div>

      {/* Temps estimé */}
      {/*<div className="flex items-center gap-1 shrink-0">*/}
      {/*  <Clock size={10} style={{ color: "var(--text-muted)" }} />*/}
      {/*  <span*/}
      {/*    className="text-[10px] font-mono px-1.5 py-0.5 rounded border"*/}
      {/*    style={{*/}
      {/*      color: "var(--text-muted)",*/}
      {/*      borderColor: "var(--border-default)",*/}
      {/*      backgroundColor: "var(--bg-overlay)",*/}
      {/*    }}*/}
      {/*  >*/}
      {/*    {task.time}*/}
      {/*  </span>*/}
      {/*</div>*/}
    </div>
  );
}
