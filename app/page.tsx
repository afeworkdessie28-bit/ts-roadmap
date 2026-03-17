"use client";

import { useState, useEffect } from "react";

interface SubTask {
  id: number;
  title: string;
  completed: boolean;
}

interface RoadmapItem {
  id: number;
  title: string;
  description: string;
  example?: string;
  subtasks: SubTask[];
}

const initialRoadmap: RoadmapItem[] = [
  {
    id: 1,
    title: "Basic Types",
    description: "Master the primitives that power everything else.",
    subtasks: [
      {
        id: 101,
        title: "Declare string, number, boolean variables",
        completed: false,
      },
      { id: 102, title: "Safely handle null and undefined", completed: false },
      {
        id: 103,
        title: "Use unknown instead of any for external data",
        completed: false,
      },
      {
        id: 104,
        title: "Return void from functions that do work",
        completed: false,
      },
    ],
  },
  {
    id: 2,
    title: "Arrays & Tuples",
    description: "Work with lists and fixed-shape data structures.",
    subtasks: [
      {
        id: 201,
        title: "Type simple arrays (string[], number[])",
        completed: false,
      },
      {
        id: 202,
        title: "Define and destructure tuples [string, number]",
        completed: false,
      },
      {
        id: 203,
        title: "Handle multi-dimensional arrays when needed",
        completed: false,
      },
    ],
  },
  {
    id: 3,
    title: "Objects & Interfaces",
    description: "Shape your data cleanly and reusably.",
    example: `interface User {
  name: string;
  age: number;
  isAdmin?: boolean;
}`,
    subtasks: [
      {
        id: 301,
        title: "Define interfaces with required + optional (?) properties",
        completed: false,
      },
      { id: 302, title: "Add readonly modifiers", completed: false },
      { id: 303, title: "Build nested object interfaces", completed: false },
      { id: 304, title: "Extend interfaces for reuse", completed: false },
    ],
  },
  {
    id: 4,
    title: "Functions",
    description: "Type everything that moves your app.",
    example: `function sum(a: number, b: number): number {
  return a + b;
}`,
    subtasks: [
      { id: 401, title: "Type parameters and return values", completed: false },
      {
        id: 402,
        title: "Use default and optional parameters",
        completed: false,
      },
      { id: 403, title: "Type arrow functions cleanly", completed: false },
    ],
  },
  {
    id: 5,
    title: "Union & Literal Types",
    description: "Create precise, self-documenting values.",
    subtasks: [
      {
        id: 501,
        title: "Build union types (string | number)",
        completed: false,
      },
      {
        id: 502,
        title: "Use literal unions for status/size fields",
        completed: false,
      },
      {
        id: 503,
        title: "Apply to Zod enums and form fields",
        completed: false,
      },
    ],
  },
  {
    id: 6,
    title: "Type Inference",
    description: "Let TypeScript work for you.",
    subtasks: [
      {
        id: 601,
        title: "Write code without explicit types where possible",
        completed: false,
      },
      {
        id: 602,
        title: "Understand inference in arrays and functions",
        completed: false,
      },
      {
        id: 603,
        title: "Avoid over-annotation on simple values",
        completed: false,
      },
    ],
  },
  {
    id: 7,
    title: "Generics (Basic)",
    description: "Build reusable components and functions.",
    example: `function wrap<T>(value: T): T[] {
  return [value];
}`,
    subtasks: [
      { id: 701, title: "Create a generic function", completed: false },
      {
        id: 702,
        title: "Make a generic React component for dynamic props",
        completed: false,
      },
      {
        id: 703,
        title: "Add basic constraints (T extends ...)",
        completed: false,
      },
    ],
  },
  {
    id: 8,
    title: "Type Aliases & Reuse",
    description: "Keep your types DRY and maintainable.",
    subtasks: [
      { id: 801, title: "Create reusable type aliases", completed: false },
      { id: 802, title: "Choose type vs interface wisely", completed: false },
      {
        id: 803,
        title: "Reuse types for props and API responses",
        completed: false,
      },
    ],
  },
  {
    id: 9,
    title: "Optional / Nullable",
    description: "Handle missing data gracefully.",
    subtasks: [
      { id: 901, title: "Mark properties optional with ?", completed: false },
      { id: 902, title: "Type null and undefined unions", completed: false },
      {
        id: 903,
        title: "Use optional chaining and null checks",
        completed: false,
      },
    ],
  },
  {
    id: 10,
    title: "Enums",
    description: "Clean status flags for SaaS apps.",
    example: `enum Status {
  Active = "active",
  Inactive = "inactive",
}`,
    subtasks: [
      { id: 1001, title: "Define string-based enums", completed: false },
      { id: 1002, title: "Use enums for app status flags", completed: false },
      {
        id: 1003,
        title: "Switch exhaustively on enum values",
        completed: false,
      },
    ],
  },
  {
    id: 11,
    title: "Type Narrowing & Guards",
    description: "Make TypeScript understand your data.",
    subtasks: [
      {
        id: 1101,
        title: "Narrow with typeof and instanceof",
        completed: false,
      },
      { id: 1102, title: "Use 'in' operator for objects", completed: false },
      { id: 1103, title: "Build a custom type guard", completed: false },
    ],
  },
  {
    id: 12,
    title: "Integration with React",
    description: "Type your components and hooks like a pro.",
    example: `interface ButtonProps {
  label: string;
  onClick: () => void;
}

const [count, setCount] = useState<number>(0);`,
    subtasks: [
      {
        id: 1201,
        title: "Type component props with interface",
        completed: false,
      },
      {
        id: 1202,
        title: "Strongly type useState and useReducer",
        completed: false,
      },
      {
        id: 1203,
        title: "Type event handlers (onClick, onChange)",
        completed: false,
      },
    ],
  },
  {
    id: 13,
    title: "TypeScript + Zod / RHF",
    description: "Zero runtime bugs in your forms.",
    subtasks: [
      { id: 1301, title: "Define Zod schemas for forms", completed: false },
      {
        id: 1302,
        title: "Infer types with z.infer<typeof schema>",
        completed: false,
      },
      {
        id: 1303,
        title: "Use typed forms with React Hook Form",
        completed: false,
      },
    ],
  },
  {
    id: 14,
    title: "Optional Advanced (Later)",
    description: "Unlock when you need more power.",
    subtasks: [
      {
        id: 1401,
        title: "Master Partial, Pick, Omit, Record",
        completed: false,
      },
      { id: 1402, title: "Build mapped types", completed: false },
      { id: 1403, title: "Explore conditional types", completed: false },
    ],
  },
];

export default function TSRoadmapTracker() {
  const [roadmap, setRoadmap] = useState<RoadmapItem[]>(initialRoadmap);
  const [showConfetti, setShowConfetti] = useState(false);

  // Load saved progress
  useEffect(() => {
    const saved = localStorage.getItem("tsRoadmapProgressV2");
    if (saved) {
      const parsed = JSON.parse(saved);
      setRoadmap((prev) =>
        prev.map((item) => {
          const savedItem = parsed.find((s: any) => s.id === item.id);
          if (savedItem) {
            return {
              ...item,
              subtasks: item.subtasks.map((sub) => {
                const savedSub = savedItem.subtasks.find(
                  (ss: any) => ss.id === sub.id,
                );
                return savedSub
                  ? { ...sub, completed: savedSub.completed }
                  : sub;
              }),
            };
          }
          return item;
        }),
      );
    }
  }, []);

  // Auto-save progress
  useEffect(() => {
    const progressToSave = roadmap.map((item) => ({
      id: item.id,
      subtasks: item.subtasks.map((sub) => ({
        id: sub.id,
        completed: sub.completed,
      })),
    }));
    localStorage.setItem("tsRoadmapProgressV2", JSON.stringify(progressToSave));
  }, [roadmap]);

  const toggleSubtask = (mainId: number, subId: number) => {
    setRoadmap((prev) =>
      prev.map((item) =>
        item.id === mainId
          ? {
              ...item,
              subtasks: item.subtasks.map((sub) =>
                sub.id === subId ? { ...sub, completed: !sub.completed } : sub,
              ),
            }
          : item,
      ),
    );
  };

  const resetProgress = () => {
    setRoadmap(initialRoadmap);
    localStorage.removeItem("tsRoadmapProgressV2");
  };

  // Calculations
  const totalSubtasks = roadmap.reduce(
    (sum, item) => sum + (item.subtasks?.length || 0),
    0,
  );
  const completedSubtasks = roadmap.reduce(
    (sum, item) =>
      sum + (item.subtasks?.filter((s) => s.completed).length || 0),
    0,
  );
  const progress =
    totalSubtasks > 0
      ? Math.round((completedSubtasks / totalSubtasks) * 100)
      : 0;

  const completedSections = roadmap.filter(
    (item) => item.subtasks?.every((s) => s.completed) || false,
  ).length;

  // Confetti on 100%
  useEffect(() => {
    if (progress === 100 && !showConfetti) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 4000);
    }
  }, [progress, showConfetti]);

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans">
      {/* Navbar */}
      <nav className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-violet-500 rounded-2xl flex items-center justify-center text-2xl">
              🟦
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tighter">
                TS Roadmap
              </h1>
              <p className="text-xs text-zinc-500 -mt-1">
                Next.js • React • RHF + Zod
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="px-4 py-1.5 bg-zinc-900 rounded-full flex items-center gap-2 text-emerald-400">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              {completedSections} / {roadmap.length} sections
            </div>
            <button
              onClick={resetProgress}
              className="px-5 py-2 text-xs font-medium bg-zinc-900 hover:bg-red-950 transition-colors rounded-2xl border border-zinc-800"
            >
              Reset
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Hero */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-zinc-900 rounded-3xl mb-6 text-sm">
            <span className="text-amber-400">🚀</span>
            <span className="font-medium">
              Granular TypeScript Learning Routine
            </span>
          </div>
          <h2 className="text-6xl font-bold tracking-tighter mb-4">
            Master TS.
            <br />
            One checkbox at a time.
          </h2>
          <p className="max-w-md mx-auto text-zinc-400 text-lg">
            Check off every micro-skill inside each section.
            <br />
            The card turns green only when everything is complete.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12 bg-zinc-900 rounded-3xl p-8">
          <div className="flex justify-between items-end mb-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-zinc-500">
                PRACTICE PROGRESS
              </div>
              <div className="text-5xl font-bold tabular-nums text-white">
                {progress}
                <span className="text-3xl text-zinc-500">%</span>
              </div>
            </div>
            {progress === 100 && (
              <div className="text-4xl animate-bounce">🎉</div>
            )}
          </div>
          <div className="h-4 bg-zinc-800 rounded-2xl overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 transition-all duration-700 rounded-2xl"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Roadmap */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roadmap.map((item) => {
            const subCompleted = item.subtasks.filter(
              (s) => s.completed,
            ).length;
            const isFullyCompleted = item.subtasks.every((s) => s.completed);

            return (
              <div
                key={item.id}
                className={`group relative bg-zinc-900 border transition-all duration-300 rounded-3xl p-8 hover:shadow-2xl hover:-translate-y-1 ${
                  isFullyCompleted
                    ? "border-emerald-500/50 bg-emerald-950/30"
                    : "border-zinc-800 hover:border-zinc-700"
                }`}
              >
                <div className="flex items-start gap-6">
                  {/* Section Number */}
                  <div className="text-5xl opacity-20 font-bold tabular-nums mt-1">
                    {String(item.id).padStart(2, "0")}
                  </div>

                  <div className="flex-1">
                    {/* Title */}
                    <h3
                      className={`text-3xl font-semibold tracking-tight transition-all ${
                        isFullyCompleted
                          ? "line-through text-emerald-400"
                          : "text-white"
                      }`}
                    >
                      {item.title}
                    </h3>

                    <p className="text-zinc-400 mt-3 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Code Example */}
                    {item.example && (
                      <div className="mt-6 bg-black/60 border border-zinc-800 rounded-2xl p-5 font-mono text-xs text-emerald-300 overflow-x-auto">
                        <pre>{item.example}</pre>
                      </div>
                    )}

                    {/* Subtasks Header */}
                    <div className="mt-8 flex items-center justify-between text-xs uppercase tracking-widest text-zinc-500">
                      <span>Key Practices</span>
                      <span className="text-emerald-400">
                        {subCompleted} / {item.subtasks.length}
                      </span>
                    </div>

                    {/* Subtask List */}
                    <ul className="mt-4 space-y-4">
                      {item.subtasks.map((sub) => (
                        <li
                          key={sub.id}
                          onClick={() => toggleSubtask(item.id, sub.id)}
                          className="flex items-start gap-4 cursor-pointer group/sub"
                        >
                          <div
                            className={`mt-0.5 w-6 h-6 flex-shrink-0 rounded-2xl border-2 flex items-center justify-center transition-all ${
                              sub.completed
                                ? "bg-emerald-500 border-emerald-500"
                                : "border-zinc-700 group-hover/sub:border-emerald-400"
                            }`}
                          >
                            {sub.completed && (
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-4 h-4 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={4}
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            )}
                          </div>
                          <span
                            className={`text-[15px] leading-tight transition-all ${
                              sub.completed
                                ? "line-through text-emerald-300"
                                : "text-zinc-300 group-hover/sub:text-white"
                            }`}
                          >
                            {sub.title}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Mastered Badge */}
                    {isFullyCompleted && (
                      <div className="absolute top-8 right-8 flex items-center gap-2 text-xs font-medium px-5 py-2 bg-emerald-500/10 text-emerald-400 rounded-full">
                        <span>✓ FULLY MASTERED</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 100% Celebration */}
        {progress === 100 && (
          <div className="mt-20 text-center">
            <div className="mx-auto w-28 h-28 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center text-8xl mb-8 animate-spin-slow">
              🏆
            </div>
            <h2 className="text-5xl font-bold mb-4">
              You are now TypeScript dangerous
            </h2>
            <p className="text-2xl text-zinc-400 max-w-lg mx-auto">
              Every single skill is checked. You can build production Next.js
              apps with full type safety.
            </p>
            <div className="mt-10 flex justify-center gap-4">
              <button
                onClick={resetProgress}
                className="px-8 py-4 bg-zinc-800 hover:bg-zinc-700 rounded-2xl text-sm font-medium transition"
              >
                Restart journey
              </button>
              <a
                href="https://github.com/afework/ts-roadmap"
                target="_blank"
                className="px-8 py-4 bg-white text-black rounded-2xl text-sm font-medium flex items-center gap-3 hover:bg-zinc-100 transition"
              >
                Share your win on GitHub →
              </a>
            </div>
          </div>
        )}

        <div className="text-center mt-20 text-xs text-zinc-500">
          Progress saved automatically in your browser • Built as your daily
          TypeScript learning routine
        </div>
      </div>
    </div>
  );
}
