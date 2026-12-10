"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Check,
  CircleCheck,
  ClipboardList,
  Folder,
  Hash,
  House,
  LayoutGrid,
  Lightbulb,
  Lock,
  Megaphone,
  MessageSquare,
  MessagesSquare,
  Plus,
  Search,
  Send,
  Sparkles,
  UserPlus,
  Zap,
} from "lucide-react";
import { TEAM_SPACE_ENABLED } from "@/config/features";

/*
 * Product mockups for the landing page, drawn in the Rasim Labs palette:
 * black, white and greys. Content is illustrative demo data inside a UI frame.
 */

export const ACCENTS = [
  { id: "graphite", name: "Graphite", color: "#0a0a0a", dark: "#fafafa" },
  { id: "blue", name: "Blue", color: "#0078FF", dark: "#0078FF" },
  { id: "indigo", name: "Indigo", color: "#6366F1", dark: "#6366F1" },
  { id: "violet", name: "Violet", color: "#9333EA", dark: "#9333EA" },
  { id: "teal", name: "Teal", color: "#0d9488", dark: "#0d9488" },
  { id: "rose", name: "Rose", color: "#e11d48", dark: "#e11d48" },
] as const;

export const ACTIVITY_PREVIEW = [
  { title: "Task updated: GST filing Q1", description: "Status is now in progress · Finance project", time: "12m ago", kind: "task" },
  { title: "Announcement: GST deadline May 31", description: "Posted by Ansh K. · Pinned notice for all staff", time: "1h ago", kind: "announce" },
  { title: "Priya Sharma joined the workspace", description: "Role: Editor", time: "2h ago", kind: "member" },
  { title: "Project updated: Diwali Campaign", description: "45% complete · Active", time: "3h ago", kind: "project" },
] as const;

const TEAM_SPACE_PREVIEW = [
  {
    id: "general",
    name: "general",
    isPrivate: false,
    messages: [
      { author: "Ansh K.", initials: "AK", time: "10:24 AM", text: "Morning team — please update your daily Kanban lists by 11 AM so we can check dispatched orders." },
      { author: "Priya S.", initials: "PS", time: "10:31 AM", text: "I have uploaded this month's draft GST invoice folder in Documents. Flag any missing vendor bills." },
    ],
  },
  {
    id: "operations",
    name: "operations",
    isPrivate: false,
    messages: [
      { author: "Jay D.", initials: "JD", time: "9:12 AM", text: "New raw materials batch arrived at warehouse. Stock count has been logged in Tasks." },
    ],
  },
  {
    id: "admin-finance",
    name: "admin-finance",
    isPrivate: true,
    messages: [
      { author: "Ansh K.", initials: "AK", time: "8:05 AM", text: "Diwali bonus sheet draft is ready. Please review the budget allocation in Documents." },
    ],
  },
] as const;

type Priority = "High" | "Medium" | "Low";

type DemoTask = {
  title: string;
  tag: string;
  due: string;
  assignees: string[];
  priority: Priority;
  subtasks?: [number, number];
  comments?: number;
  done?: boolean;
};

const BOARD: { id: string; title: string; tasks: DemoTask[] }[] = [
  {
    id: "todo",
    title: "To do",
    tasks: [
      { title: "GST filing & Q1 tax audit", tag: "Finance", due: "May 24", assignees: ["PS"], priority: "High", subtasks: [1, 4], comments: 3 },
      { title: "Renew warehouse lease", tag: "Admin", due: "May 30", assignees: ["AK"], priority: "Medium" },
    ],
  },
  {
    id: "progress",
    title: "In progress",
    tasks: [
      { title: "Launch Diwali promo campaign", tag: "Marketing", due: "May 21", assignees: ["AK", "RM"], priority: "High", subtasks: [5, 8], comments: 7 },
      { title: "Onboard 3 sales executives", tag: "HR", due: "May 22", assignees: ["PS"], priority: "Low", subtasks: [2, 3] },
    ],
  },
  {
    id: "review",
    title: "In review",
    tasks: [
      { title: "Vendor price list — FY27", tag: "Procurement", due: "May 20", assignees: ["JD"], priority: "Medium", comments: 2 },
    ],
  },
  {
    id: "done",
    title: "Done",
    tasks: [
      { title: "Inventory restock", tag: "Operations", due: "May 18", assignees: ["JD"], priority: "Low", done: true },
      { title: "Publish holiday calendar", tag: "Admin", due: "May 15", assignees: ["AK"], priority: "Low", done: true },
    ],
  },
];

const AVATAR_TONES: Record<string, string> = {
  AK: "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900",
  PS: "bg-zinc-600 text-white dark:bg-zinc-400 dark:text-zinc-900",
  JD: "bg-zinc-400 text-white dark:bg-zinc-600 dark:text-white",
  RM: "bg-zinc-300 text-zinc-800 dark:bg-zinc-700 dark:text-white",
};

function Avatar({ initials, size = "sm" }: { initials: string; size?: "xs" | "sm" }) {
  const sizeCls = size === "xs" ? "size-5 text-[8px]" : "size-6 text-[9px]";
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold ring-2 ring-rl-card ${sizeCls} ${AVATAR_TONES[initials] ?? "bg-zinc-500 text-white"}`}
    >
      {initials}
    </span>
  );
}

function PriorityBars({ priority }: { priority: Priority }) {
  const level = priority === "High" ? 3 : priority === "Medium" ? 2 : 1;
  return (
    <span className="inline-flex items-end gap-[2px]" title={`${priority} priority`}>
      {[1, 2, 3].map((bar) => (
        <span
          key={bar}
          className={`w-[3px] rounded-sm ${bar <= level ? "bg-rl-fg" : "bg-rl-silver"}`}
          style={{ height: 4 + bar * 2 }}
        />
      ))}
    </span>
  );
}

function TaskCard({ task, accent }: { task: DemoTask; accent: string }) {
  const progress = task.subtasks ? Math.round((task.subtasks[0] / task.subtasks[1]) * 100) : null;
  return (
    <div
      className={`rounded-xl border border-rl-border bg-rl-card p-3 shadow-sm shadow-black/[0.03] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${task.done ? "opacity-60" : ""}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex rounded-full bg-rl-muted px-2 py-0.5 text-[10px] font-medium text-rl-muted-fg">{task.tag}</span>
        <PriorityBars priority={task.priority} />
      </div>
      <p className={`mt-2 text-[12px] font-semibold leading-snug ${task.done ? "text-rl-muted-fg line-through" : "text-rl-fg"}`}>
        {task.title}
      </p>
      {progress !== null && (
        <div className="mt-2.5">
          <div className="flex items-center justify-between font-mono text-[9px] tabular-nums text-rl-muted-fg">
            <span>{task.subtasks![0]}/{task.subtasks![1]}</span>
            <span>{progress}%</span>
          </div>
          <div className="mt-1 h-1 overflow-hidden rounded-full bg-rl-muted">
            <div className="h-full rounded-full transition-all duration-500" style={{ width: `${progress}%`, backgroundColor: accent }} />
          </div>
        </div>
      )}
      <div className="mt-2.5 flex items-center justify-between">
        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-rl-muted-fg">
          {task.done ? <CircleCheck className="size-3.5" /> : <Calendar className="size-3.5" />}
          {task.done ? "Done" : task.due}
          {task.comments ? (
            <span className="ml-1.5 inline-flex items-center gap-0.5">
              <MessageSquare className="size-3" />
              {task.comments}
            </span>
          ) : null}
        </span>
        <span className="flex -space-x-1.5">
          {task.assignees.map((a) => (
            <Avatar key={a} initials={a} size="xs" />
          ))}
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero product window                                                 */
/* ------------------------------------------------------------------ */

type HeroView = "board" | "brain" | "activity" | "team";

export function HeroAppMockup({ isDark = false }: { isDark?: boolean }) {
  const [view, setView] = useState<HeroView>("board");
  const [accentId, setAccentId] = useState<(typeof ACCENTS)[number]["id"]>("graphite");
  const [channelId, setChannelId] = useState<string>("general");
  const accentDef = ACCENTS.find((a) => a.id === accentId) ?? ACCENTS[0];
  const accent = isDark ? accentDef.dark : accentDef.color;
  const accentText = accentId === "graphite" ? (isDark ? "#0a0a0a" : "#ffffff") : "#ffffff";
  const channel = TEAM_SPACE_PREVIEW.find((c) => c.id === channelId) ?? TEAM_SPACE_PREVIEW[0];

  const views: { id: HeroView; label: string; Icon: typeof LayoutGrid }[] = [
    { id: "board", label: "Board", Icon: LayoutGrid },
    { id: "brain", label: "Brain Board", Icon: Lightbulb },
    TEAM_SPACE_ENABLED
      ? { id: "team", label: "Team Space", Icon: MessagesSquare }
      : { id: "activity", label: "Activity", Icon: Zap },
  ];

  const sidebar = [
    { label: "Home", Icon: House },
    { label: "My tasks", Icon: ClipboardList, count: 6 },
    { label: "Projects", Icon: Folder, active: true },
    { label: "Brain Boards", Icon: Lightbulb },
    { label: "Activity", Icon: Zap },
    { label: "Announcements", Icon: Megaphone },
  ];

  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-2xl border border-rl-border bg-rl-card shadow-2xl shadow-black/10 dark:shadow-black/60">
        {/* Title bar */}
        <div className="flex items-center gap-3 border-b border-rl-border bg-rl-muted/60 px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-rl-silver" />
            <span className="size-2.5 rounded-full bg-rl-silver" />
            <span className="size-2.5 rounded-full bg-rl-silver" />
          </div>
          <div className="mx-auto flex w-full max-w-xs items-center justify-center gap-1.5 rounded-md border border-rl-border bg-rl-card px-3 py-1 font-mono text-[10px] text-rl-muted-fg">
            <Lock className="size-3" aria-hidden="true" />
            tasksos.rasimlabs.store
          </div>
          <div className="w-[46px]" />
        </div>

        <div className="flex min-h-[460px] text-left">
          {/* Sidebar */}
          <aside className="hidden w-52 shrink-0 flex-col border-r border-rl-border bg-rl-muted/40 p-3 md:flex">
            <div className="flex items-center gap-2 rounded-lg px-2 py-1.5">
              <span className="flex size-6 items-center justify-center rounded-md text-[11px] font-bold" style={{ backgroundColor: accent, color: accentText }}>
                S
              </span>
              <div className="min-w-0">
                <p className="truncate text-[12px] font-semibold text-rl-fg">Sharma Traders</p>
                <p className="text-[10px] text-rl-muted-fg">Pro workspace</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-lg border border-rl-border bg-rl-card px-2 py-1.5 text-[11px] text-rl-muted-fg">
              <Search className="size-3.5" aria-hidden="true" />
              Search
              <span className="ml-auto rounded border border-rl-border px-1 font-mono text-[9px]">⌘K</span>
            </div>
            <nav className="mt-3 space-y-0.5" aria-hidden="true">
              {sidebar.map(({ label, Icon, active, count }) => (
                <div
                  key={label}
                  className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] font-medium ${
                    active ? "bg-rl-card text-rl-fg shadow-sm ring-1 ring-rl-border" : "text-rl-muted-fg"
                  }`}
                >
                  <Icon className="size-4" />
                  {label}
                  {count ? <span className="ml-auto font-mono text-[10px] tabular-nums">{count}</span> : null}
                </div>
              ))}
            </nav>
            <p className="mt-5 px-2 text-[10px] font-medium uppercase tracking-widest text-rl-muted-fg">Projects</p>
            <div className="mt-1.5 space-y-0.5">
              {["Diwali Campaign", "Finance & GST", "Warehouse Ops"].map((p, i) => (
                <div key={p} className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] ${i === 0 ? "font-semibold text-rl-fg" : "text-rl-muted-fg"}`}>
                  <span className={`size-2 rounded-sm ${i === 0 ? "bg-rl-fg" : "bg-rl-silver"}`} />
                  {p}
                </div>
              ))}
            </div>
            <div className="mt-auto rounded-xl border border-rl-border bg-rl-card p-2.5">
              <p className="flex items-center gap-1 text-[11px] font-semibold text-rl-fg">
                <Sparkles className="size-3.5" aria-hidden="true" /> TasksOS Copilot
              </p>
              <p className="mt-0.5 text-[10px] leading-snug text-rl-muted-fg">
                <span className="font-mono tabular-nums">84</span> AI credits left this month
              </p>
            </div>
          </aside>

          {/* Main */}
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex flex-wrap items-center gap-3 border-b border-rl-border px-4 py-3">
              <div className="min-w-0">
                <p className="text-[10px] font-medium text-rl-muted-fg">Projects / Marketing</p>
                <p className="flex items-center gap-2 text-sm font-semibold tracking-[-0.01em] text-rl-fg">
                  Diwali Campaign
                  <span className="inline-flex items-center gap-1 rounded-full bg-rl-muted px-2 py-0.5 text-[10px] font-medium text-rl-muted-fg">
                    <span className="size-1.5 rounded-full bg-rl-fg/50" />
                    On track
                  </span>
                </p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <span className="hidden -space-x-1.5 sm:flex">
                  {["AK", "PS", "JD", "RM"].map((a) => (
                    <Avatar key={a} initials={a} />
                  ))}
                </span>
                <span
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-medium shadow-sm"
                  style={{ backgroundColor: accent, color: accentText }}
                >
                  <Plus className="size-3.5" aria-hidden="true" /> New task
                </span>
              </div>
              <div className="flex w-full flex-wrap items-center justify-between gap-2">
                <div role="tablist" aria-label="Preview views" className="flex gap-1 rounded-lg bg-rl-muted p-0.5">
                  {views.map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={view === id}
                      onClick={() => setView(id)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors duration-200 ${
                        view === id ? "bg-rl-card text-rl-fg shadow-sm" : "text-rl-muted-fg hover:text-rl-fg"
                      }`}
                    >
                      <Icon className="size-3.5" aria-hidden="true" />
                      {label}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="hidden text-[10px] font-medium text-rl-muted-fg lg:inline">Accent</span>
                  {ACCENTS.map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => setAccentId(a.id)}
                      aria-label={`${a.name} accent`}
                      aria-pressed={accentId === a.id}
                      title={`${a.name} accent`}
                      className={`size-4 cursor-pointer rounded-full ring-offset-2 ring-offset-rl-card transition-transform duration-200 ${accentId === a.id ? "scale-110 ring-2 ring-rl-fg" : "hover:scale-110"}`}
                      style={{ backgroundColor: isDark ? a.dark : a.color, boxShadow: a.id === "graphite" ? "inset 0 0 0 1px rgb(127 127 127 / 0.4)" : undefined }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="relative flex-1 overflow-hidden bg-rl-muted/30 p-4">
              <AnimatePresence mode="wait">
                {view === "board" && (
                  <motion.div
                    key="board"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-2 gap-3 lg:grid-cols-4"
                  >
                    {BOARD.map((col, ci) => (
                      <div key={col.id} className={`min-w-0 space-y-2 ${ci > 1 ? "hidden lg:block" : ""}`}>
                        <div className="flex items-center justify-between px-0.5">
                          <span className="flex items-center gap-1.5 text-[11px] font-semibold text-rl-fg">
                            {col.title}
                            <span className="font-mono text-[10px] font-normal tabular-nums text-rl-muted-fg">{String(col.tasks.length).padStart(2, "0")}</span>
                          </span>
                          <Plus className="size-3.5 text-rl-muted-fg" aria-hidden="true" />
                        </div>
                        {col.tasks.map((t) => (
                          <TaskCard key={t.title} task={t} accent={accent} />
                        ))}
                      </div>
                    ))}
                  </motion.div>
                )}

                {view === "brain" && (
                  <motion.div
                    key="brain"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="relative h-[360px] rounded-xl bg-[radial-gradient(circle,var(--rl-silver)_1px,transparent_1px)] [background-size:16px_16px]"
                  >
                    <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
                      <path d="M 200 90 C 300 90, 320 170, 420 175" fill="none" stroke="currentColor" className="text-rl-muted-fg" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="5 5" />
                      <path d="M 180 130 C 180 220, 220 250, 260 265" fill="none" stroke="currentColor" className="text-rl-muted-fg" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="5 5" />
                    </svg>
                    <StickyNote className="left-[4%] top-[6%] w-44 rotate-[-2deg]" label="Warehouse layout" title="Optimize packing space" body="Move racks closer to the dock to speed up dispatch." />
                    <StickyNote className="right-[6%] top-[34%] w-48 rotate-[1.5deg]" label="Diwali campaign" title="Discount codes setup" body="10% coupons for wholesale distributors and bulk buyers." />
                    <StickyNote className="bottom-[6%] left-[22%] w-52 rotate-[-1deg]" label="Operations" title="Onboard new supplier" body="Verify GST details and bank info before the first order." converted />
                    <div className="absolute bottom-[10%] right-[8%] flex items-center gap-1.5 rounded-full border border-rl-border bg-rl-card px-2.5 py-1 text-[10px] font-medium text-rl-muted-fg shadow-sm">
                      <Avatar initials="PS" size="xs" /> Priya is editing
                    </div>
                  </motion.div>
                )}

                {view === "activity" && (
                  <motion.div
                    key="activity"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="mx-auto max-w-xl"
                  >
                    <ActivityTimeline />
                  </motion.div>
                )}

                {view === "team" && (
                  <motion.div
                    key="team"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex min-h-[340px] gap-3"
                  >
                    <div className="w-40 shrink-0 rounded-xl border border-rl-border bg-rl-card p-2.5">
                      <p className="mb-1.5 text-[10px] font-medium uppercase tracking-widest text-rl-muted-fg">Channels</p>
                      {TEAM_SPACE_PREVIEW.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setChannelId(c.id)}
                          className={`flex w-full cursor-pointer items-center gap-1.5 rounded-md px-2 py-1.5 text-left text-[11px] font-medium ${channelId === c.id ? "bg-rl-muted text-rl-fg" : "text-rl-muted-fg"}`}
                        >
                          {c.isPrivate ? <Lock className="size-3.5" /> : <Hash className="size-3.5" />}
                          {c.name}
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-1 flex-col rounded-xl border border-rl-border bg-rl-card p-3">
                      <p className="border-b border-rl-border pb-2 text-[12px] font-semibold text-rl-fg"># {channel.name}</p>
                      <div className="mt-2 flex-1 space-y-2.5">
                        {channel.messages.map((m) => (
                          <div key={m.author + m.time} className="flex gap-2">
                            <Avatar initials={m.initials} />
                            <div>
                              <p className="text-[11px] font-semibold text-rl-fg">
                                {m.author} <span className="font-mono font-normal text-rl-muted-fg">{m.time}</span>
                              </p>
                              <p className="text-[11px] leading-relaxed text-rl-muted-fg">{m.text}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Floating callouts (decorative) */}
      <div
        aria-hidden="true"
        className="absolute -left-8 top-1/3 hidden w-60 rounded-2xl border border-rl-border bg-rl-card/95 p-4 text-left shadow-xl shadow-black/10 backdrop-blur xl:block"
      >
        <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-widest text-rl-muted-fg">
          <Sparkles className="size-3.5" /> Copilot
        </p>
        <p className="mt-2 text-[13px] font-semibold leading-snug text-rl-fg">Generated 8 tasks for &ldquo;Diwali launch plan&rdquo;</p>
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-rl-muted">
          <motion.div className="h-full rounded-full bg-rl-fg" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ delay: 0.8, duration: 1.4, ease: "easeOut" }} />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute -right-8 bottom-16 hidden items-center gap-3 rounded-2xl border border-rl-border bg-rl-card/95 p-3.5 pr-5 text-left shadow-xl shadow-black/10 backdrop-blur xl:flex"
      >
        <span className="flex size-9 items-center justify-center rounded-xl bg-rl-muted ring-1 ring-rl-border">
          <Check className="size-4 text-rl-fg" />
        </span>
        <div>
          <p className="text-[13px] font-semibold text-rl-fg">Jay completed a task</p>
          <p className="text-[11px] text-rl-muted-fg">Inventory restock · just now</p>
        </div>
      </div>
    </div>
  );
}

function StickyNote({ className, label, title, body, converted }: { className: string; label: string; title: string; body: string; converted?: boolean }) {
  return (
    <div className={`absolute rounded-xl border border-rl-border bg-rl-card p-3 shadow-md shadow-black/5 ${className}`}>
      <p className="text-[10px] font-medium uppercase tracking-widest text-rl-muted-fg">{label}</p>
      <p className="mt-1 text-[12px] font-semibold text-rl-fg">{title}</p>
      <p className="mt-1 text-[10px] leading-snug text-rl-muted-fg">{body}</p>
      {converted && (
        <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-rl-muted px-2 py-0.5 text-[9px] font-medium text-rl-fg">
          <ClipboardList className="size-3" /> Converted to task
        </span>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Activity timeline                                                   */
/* ------------------------------------------------------------------ */

const KIND_ICON = {
  task: ClipboardList,
  announce: Megaphone,
  member: UserPlus,
  project: Folder,
} as const;

export function ActivityTimeline() {
  return (
    <ol className="relative space-y-3 text-left before:absolute before:top-3 before:bottom-3 before:left-[17px] before:w-px before:bg-rl-border">
      {ACTIVITY_PREVIEW.map((item) => {
        const Icon = KIND_ICON[item.kind];
        return (
          <li key={item.title} className="relative flex gap-3">
            <span className="relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border-4 border-rl-bg bg-rl-primary text-rl-primary-fg">
              <Icon className="size-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1 rounded-xl border border-rl-border bg-rl-card px-3.5 py-2.5 shadow-sm shadow-black/[0.03]">
              <div className="flex items-start justify-between gap-3">
                <p className="text-[13px] font-semibold text-rl-fg">{item.title}</p>
                <span className="shrink-0 font-mono text-[10px] text-rl-muted-fg">{item.time}</span>
              </div>
              <p className="mt-0.5 text-[12px] text-rl-muted-fg">{item.description}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Copilot chat mockup (sits on a black section)                       */
/* ------------------------------------------------------------------ */

const COPILOT_PROMPTS = [
  {
    id: "campaign",
    label: "Marketing campaign",
    prompt: "Plan a 7-day Diwali marketing campaign for our retail store",
    tasks: ["Finalize festive offer & discount codes", "Design WhatsApp and Instagram creatives", "Brief store staff on offer rules", "Schedule daily social posts", "Restock top-selling items", "Track daily sales against target", "Hold a post-campaign review"],
  },
  {
    id: "onboarding",
    label: "HR onboarding",
    prompt: "Create an onboarding checklist for a new sales executive",
    tasks: ["Collect ID, PAN and bank details", "Set up email and workspace access", "Share product catalogue and price list", "Shadow a senior rep for two days", "Assign the first 10 leads", "Week-one check-in with manager"],
  },
  {
    id: "gst",
    label: "GST filing",
    prompt: "Break down our monthly GST filing into tasks",
    tasks: ["Collect all sales invoices", "Reconcile purchase bills with GSTR-2B", "Prepare the GSTR-1 draft", "Review with the accountant", "File GSTR-3B and pay liability", "Archive the acknowledgement"],
  },
] as const;

export function CopilotMockup() {
  const [active, setActive] = useState<(typeof COPILOT_PROMPTS)[number]["id"]>("campaign");
  const current = COPILOT_PROMPTS.find((p) => p.id === active) ?? COPILOT_PROMPTS[0];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 text-left shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
        <p className="flex items-center gap-2 text-sm font-semibold text-white">
          <span className="flex size-7 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/15">
            <Sparkles className="size-4" aria-hidden="true" />
          </span>
          TasksOS Copilot
        </p>
        <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-zinc-300">1 credit per generation</span>
      </div>

      <div className="flex flex-wrap gap-1.5 px-5 pt-5" role="tablist" aria-label="Example prompts">
        {COPILOT_PROMPTS.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={active === p.id}
            onClick={() => setActive(p.id)}
            className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-medium transition-colors duration-200 ${
              active === p.id ? "bg-white text-zinc-950" : "border border-white/10 text-zinc-300 hover:bg-white/10"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="space-y-4 p-5">
        <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-white px-4 py-2.5 text-[13px] font-medium text-zinc-950">
          {current.prompt}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0 }}
            variants={{ show: { transition: { staggerChildren: 0.06 } } }}
            className="max-w-[94%] rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.04] p-4"
          >
            <motion.p variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} className="text-[13px] text-zinc-400">
              Here is a ready-to-use plan with {current.tasks.length} tasks.
            </motion.p>
            <ul className="mt-3 space-y-1.5">
              {current.tasks.map((t, i) => (
                <motion.li
                  key={t}
                  variants={{ hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0 } }}
                  className="flex items-center gap-3 rounded-lg bg-white/[0.03] px-3 py-2 text-[13px] text-zinc-100"
                >
                  <span className="font-mono text-[11px] tabular-nums text-zinc-500">{String(i + 1).padStart(2, "0")}</span>
                  {t}
                </motion.li>
              ))}
            </ul>
            <motion.div variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-[12px] font-medium text-zinc-950">
                <Plus className="size-3.5" aria-hidden="true" /> Add {current.tasks.length} tasks to board
              </span>
              <span className="inline-flex items-center rounded-lg border border-white/15 px-3 py-1.5 text-[12px] font-medium text-zinc-300">Regenerate</span>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[13px] text-zinc-500">
          Ask Copilot to plan, summarise or draft
          <Send className="ml-auto size-4 text-zinc-400" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
