type State = "no_opt_in" | "tag_initialized" | "tag_pending" | "unknown";
export function analyticsAtSubmit(browser: Window): State;
export function safeAnalyticsState(value: unknown): State;
