// Page object for the Multi-Agent Command Desk demo.
// Shared by the manual UI and the agent actions (site-actions.js).
const SUBORDINATES = [
  { id: "gemini", name: "Gemini", specialty: "summarization, long context", tier: "free" },
  { id: "groq", name: "Groq", specialty: "fast translation, batch drafts", tier: "free" },
  { id: "kimi", name: "Kimi", specialty: "Chinese writing, code", tier: "prepaid balance, used sparingly" },
  { id: "openrouter", name: "OpenRouter", specialty: "free model supermarket", tier: "free models only" },
  { id: "zhipu", name: "Zhipu GLM", specialty: "Chinese, image/video", tier: "free" },
];
const REPLAY = [
  ["Owner -> Wally", "Collect firsthand info: AI tools + free quotas + contests. Verify everything."],
  ["Wally -> 5 subordinates", "Split topics, fed firsthand source material, drafts only - no fabrication."],
  ["Subordinate drafts", "Three drafts returned; one free pool was rate-limited. Drafts are unverified."],
  ["Wally verification", "Checked each claim against official pages: most drafts outdated or fabricated. Kept only 3 of about 30 claims."],
  ["Wally -> Owner", "Purified report with firsthand links. Originals archived, never deleted."],
];
let tasks = [];
let version = 0;
function renderLog() {
  if (typeof document === "undefined") return;
  const log = document.getElementById("log");
  if (!log) return;
  log.innerHTML = tasks.map(t =>
    `<div class="msg"><b>${t.assignee}</b>: ${t.task} <small>(${t.status})</small></div>`).join("");
}
export class App {
  static page = {
    getState() {
      return {
        lead: "Wally",
        subordinates: SUBORDINATES.map(s => ({ ...s })),
        tasks: tasks.map(t => ({ ...t })),
        version,
        note: "Demo page state only. Real dispatch runs in the owner's private workspace; this page holds no keys.",
      };
    },
    subordinateIds() { return SUBORDINATES.map(s => s.id); },
    dispatchTask(assigneeId, task) {
      const sub = SUBORDINATES.find(s => s.id === assigneeId);
      if (!sub) return { ok: false, reason: `Unknown subordinate: ${assigneeId}` };
      if (!task || task.trim().length < 3) return { ok: false, reason: "Task text is too short." };
      const record = { assignee: sub.name, task: task.trim(), status: "queued on this page (demo)" };
      tasks.push(record); version++; renderLog();
      return { ok: true, record, version };
    },
    replayDispatch() {
      tasks = REPLAY.map(([a, t]) => ({ assignee: a, task: t, status: "replayed from a real task, sanitized" }));
      version++; renderLog();
      return { ok: true, steps: tasks.length, version };
    },
  };
}
if (typeof document !== "undefined") {
  const cards = document.getElementById("cards");
  if (cards) cards.innerHTML = SUBORDINATES.map(s =>
    `<div class="card"><span class="dot"></span> <b>${s.name}</b><p>${s.specialty}</p><small>${s.tier}</small></div>`).join("");
  document.getElementById("replay")?.addEventListener("click", () => App.page.replayDispatch());
}
