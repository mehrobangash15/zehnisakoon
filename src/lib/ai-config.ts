// Optional AI assistant. OFF. Turning it on needs, at minimum:
// - a server-side endpoint (never put an API key in this static app),
// - a written consent screen shown before first use,
// - a crisis filter that shows /crisis numbers and never relies on the model,
// - clinical review of the system prompt and sample conversations,
// - no journal, letters or mood history ever included in requests,
// - an age gate (not for under-18s until safeguarding rules exist).
// See docs/ADMIN.md, "AI assistant".
export const AI_ASSISTANT = {
  enabled: false,
  endpoint: '', // e.g. a Supabase Edge Function URL, when it exists
} as const;
