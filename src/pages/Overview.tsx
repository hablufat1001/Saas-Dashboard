import { useEffect, useMemo, useState } from "react";
import type { ReactNode, CSSProperties } from "react";

import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  closestCenter,
} from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";

import {
  SortableContext,
  useSortable,
  arrayMove,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import StatCard from "../components/StatCard";
import {
  Users,
  DollarSign,
  TrendingUp,
  Server,
  UserPlus,
  TrendingDown,
  Timer,
  Ticket,
  Smile,
  Activity,
  Percent,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import {
  DEFAULT_ORDER,
  DENSITY_KEY,
  LS_KEY,
  type Density,
  type CardId,
  sanitizeOrder,
} from "../features/overviewConfig";

/** ---------- Card map ---------- */
const CARD_MAP: Record<CardId, { title: string; value: string; icon: LucideIcon }> = {
  activeUsers: { title: "Active Users", value: "1,423", icon: Users },
  monthlyRevenue: { title: "Monthly Revenue", value: "$9,850", icon: DollarSign },
  growthRate: { title: "Growth Rate", value: "12.4%", icon: TrendingUp },
  serverUptime: { title: "Server Uptime", value: "99.98%", icon: Server },
  newSignups: { title: "New Signups", value: "326", icon: UserPlus },
  customerChurn: { title: "Customer Churn", value: "3.2%", icon: TrendingDown },
  avgSessionTime: { title: "Avg. Session Time", value: "5m 24s", icon: Timer },
  supportTickets: { title: "Support Tickets", value: "27 Open", icon: Ticket },
  customerSatisfaction: { title: "Customer Satisfaction", value: "89%", icon: Smile },
  bounceRate: { title: "Bounce Rate", value: "18%", icon: Activity },
  conversionRate: { title: "Conversion Rate", value: "7.2%", icon: Percent },
  dailyActiveUsers: { title: "Daily Active Users", value: "830", icon: Activity },
};

/** ---------- Sortable card shell ---------- */
function SortableCard(props: {
  id: CardId;
  children: ReactNode;
  density: Density;
}) {
  const { id, children, density } = props;
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id });

  const style: CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const paddingClass =
    density === "compact"
      ? "p-2.5 md:p-3"
      : density === "comfortable"
      ? "p-4 md:p-5"
      : "p-3 md:p-4"; // cozy

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={[
        "rounded-2xl border border-gray-200 dark:border-gray-700",
        "bg-white dark:bg-gray-800 shadow-sm",
        "transition-colors",
        paddingClass,
        isDragging ? "ring-2 ring-blue-400 ring-offset-1 ring-offset-transparent" : "",
      ].join(" ")}
    >
      <div className="flex justify-end mb-1.5">
        {/* Drag handle (dark-mode aware color) */}
        <button
          type="button"
          aria-label="Drag to reorder"
          className={[
            "cursor-grab active:cursor-grabbing p-1.5 rounded transition-colors",
            "text-gray-400 hover:text-gray-600",
            "dark:text-gray-400 dark:hover:text-gray-200",
            "hover:bg-gray-100 dark:hover:bg-gray-700",
          ].join(" ")}
          {...attributes}
          {...listeners}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="opacity-80"
            aria-hidden="true"
          >
            <circle cx="7" cy="6" r="1.5" />
            <circle cx="12" cy="6" r="1.5" />
            <circle cx="17" cy="6" r="1.5" />
            <circle cx="7" cy="12" r="1.5" />
            <circle cx="12" cy="12" r="1.5" />
            <circle cx="17" cy="12" r="1.5" />
            <circle cx="7" cy="18" r="1.5" />
            <circle cx="12" cy="18" r="1.5" />
            <circle cx="17" cy="18" r="1.5" />
          </svg>
        </button>
      </div>

      {children}
    </div>
  );
}

/** ---------- Page ---------- */
export default function Overview() {
  // layout
  const [order, setOrder] = useState<CardId[]>(() => {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? sanitizeOrder(JSON.parse(raw)) : DEFAULT_ORDER;
  });

  // density
  const [density, setDensity] = useState<Density>(() => {
    return (localStorage.getItem(DENSITY_KEY) as Density) ?? "cozy";
  });

  // persist order
  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(order));
  }, [order]);

  // sensors
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function onDragEnd(e: DragEndEvent) {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const oldIndex = order.indexOf(active.id as CardId);
    const newIndex = order.indexOf(over.id as CardId);
    setOrder((prev) => arrayMove(prev, oldIndex, newIndex));
  }

  // listen for Settings changes
  useEffect(() => {
    const refresh = () => {
      const raw = localStorage.getItem(LS_KEY);
      setOrder(raw ? sanitizeOrder(JSON.parse(raw)) : DEFAULT_ORDER);
      setDensity(((localStorage.getItem(DENSITY_KEY) as Density) ?? "cozy"));
    };
    window.addEventListener("overview:config-changed", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("overview:config-changed", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const items = useMemo(() => order, [order]);

  // grid class by density
  const gridClass =
    density === "compact"
      ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 select-none"
      : density === "comfortable"
      ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 select-none"
      : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 select-none"; // cozy

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold">Overview</h1>
        <button
          type="button"
          onClick={() => setOrder(DEFAULT_ORDER)}
          className="text-sm px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          Reset layout
        </button>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={items} strategy={rectSortingStrategy}>
          <div className={gridClass}>
            {items.map((id) => {
              const { title, value, icon } = CARD_MAP[id];
              return (
                <SortableCard key={id} id={id} density={density}>
                  <StatCard title={title} value={value} icon={icon} />
                </SortableCard>
              );
            })}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
