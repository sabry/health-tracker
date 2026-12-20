// A weekly exercise schedule: rotates the muscle-group focus across the
// week so every major group (push, legs/glutes, core/back, balance,
// cardio) gets trained at least once, with one full rest day and one
// longer, combined "everything" session. Exercise ids below must match an
// id in EXERCISES (exercises.js) — that's where the actual instructions,
// targets, and logging live; this file only decides which ones belong on
// which day.
//
// Index matches JavaScript's Date.getDay() (0 = Sunday ... 6 = Saturday),
// so "today" can be looked up directly without any remapping.
export const WEEKLY_SCHEDULE = [
  {
    day: "Sunday",
    short: "Sun",
    icon: "🌿",
    focus: "Rest day",
    rest: true,
    exerciseIds: [],
    note: "Full rest — this is when muscles actually rebuild, not wasted time. A short walk or light stretching is fine if you feel like moving, but nothing is required today.",
  },
  {
    day: "Monday",
    short: "Mon",
    icon: "💪",
    focus: "Push — chest, shoulders & triceps",
    exerciseIds: ["pushups", "shoulder-press", "triceps-dips", "shoulder-stretch"],
  },
  {
    day: "Tuesday",
    short: "Tue",
    icon: "🦵",
    focus: "Legs & glutes",
    exerciseIds: ["chair-stand", "calf-raises", "glute-bridge", "side-leg-raises", "hamstring-stretch", "calf-stretch"],
  },
  {
    day: "Wednesday",
    short: "Wed",
    icon: "🧍",
    focus: "Core & back (pull)",
    exerciseIds: ["situps", "plank", "superman", "towel-row", "trunk-rotation", "lower-back-stretch"],
  },
  {
    day: "Thursday",
    short: "Thu",
    icon: "🤸",
    focus: "Balance & mobility",
    lighter: true,
    exerciseIds: ["one-foot-balance", "tandem-stance", "cat-cow", "hip-flexor-stretch", "neck-stretch"],
  },
  {
    day: "Friday",
    short: "Fri",
    icon: "🏃",
    focus: "Cardio",
    exerciseIds: ["step-test-2min", "step-ups", "hamstring-stretch", "calf-stretch"],
  },
  {
    day: "Saturday",
    short: "Sat",
    icon: "🔁",
    focus: "Full-body (longer session)",
    longer: true,
    exerciseIds: ["pushups", "chair-stand", "plank", "glute-bridge", "bird-dog", "one-foot-balance", "step-test-2min", "shoulder-stretch", "hamstring-stretch"],
  },
];

export function scheduleForDay(dayIndex) {
  return WEEKLY_SCHEDULE[((dayIndex % 7) + 7) % 7];
}

export function todaysSchedule(date = new Date()) {
  return scheduleForDay(date.getDay());
}
