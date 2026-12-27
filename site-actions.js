import { App } from "./script.js";
class SiteActions {
  static registerActions(actions) {
    actions.register({
      name: "get_team_state",
      description: "Read the command desk team (lead Wally and five subordinate AIs with specialties) and the task records shown on this page. Call before answering about the team or tasks.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getState(),
    });
    actions.register({
      name: "dispatch_task",
      description: "Queue a demo task record for one subordinate on this page. Call only when the visitor asks to dispatch or assign a task. This records the dispatch on the page; it does not call any external AI and costs nothing.",
      effect: "write",
      inputSchema: {
        type: "object", additionalProperties: false, required: ["assignee", "task"],
        properties: {
          assignee: { type: "string", enum: App.page.subordinateIds(), description: "Subordinate id from website_get_team_state." },
          task: { type: "string", minLength: 3, maxLength: 300, description: "The task text." },
        },
      },
      execute: (args) => App.page.dispatchTask(args.assignee, args.task),
    });
    actions.register({
      name: "replay_dispatch",
      description: "Replay a sanitized real dispatch (owner -> lead -> subordinates -> verification -> purified report) into the page log. Call when the visitor asks to see how a dispatch works.",
      effect: "write",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.replayDispatch(),
    });
  }
}
export const registerActions = SiteActions.registerActions;
