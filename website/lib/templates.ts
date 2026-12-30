/** The app's 14 built-in templates, free ones first. Names and texts are in
 *  ui.json; the pictures are drawn by the app itself. */
export const TEMPLATES = [
  { id: "today_dashboard", free: true },
  { id: "minimal_agenda", free: true },
  { id: "just_todo", free: true },
  { id: "countdown", free: true },
  { id: "morning_briefing", free: true },
  { id: "student_planner", free: true },
  { id: "minimal_notes", free: true },
  { id: "meeting_day", free: false },
  { id: "weekly_overview", free: false },
  { id: "priority_focus", free: false },
  { id: "dark_focus", free: false },
  { id: "split_layout", free: false },
  { id: "fitness", free: false },
  { id: "full_dashboard", free: false },
] as const;

export type TemplateId = (typeof TEMPLATES)[number]["id"];
