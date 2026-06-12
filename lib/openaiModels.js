/** @typedef {{ id: string; label: string }} OpenAIModelOption */

/** @type {readonly string[]} */
export const ADMIN_CHAT_MODELS = [
  "gpt-4o",
  "gpt-4o-mini",
  "gpt-4-turbo",
  "o3-mini",
];

/** @type {readonly string[]} */
export const VISITOR_CHAT_MODELS = ["gpt-4o-mini", "gpt-4o", "gpt-4-turbo"];

/** @type {OpenAIModelOption[]} */
export const ADMIN_MODEL_OPTIONS = [
  { id: "gpt-4o", label: "GPT-4o" },
  { id: "gpt-4o-mini", label: "GPT-4o mini" },
  { id: "gpt-4-turbo", label: "GPT-4 Turbo" },
  { id: "o3-mini", label: "o3-mini" },
];

const DEFAULT_ADMIN_MODEL = "gpt-4o";
const DEFAULT_VISITOR_MODEL = "gpt-4o-mini";

/**
 * @param {string | undefined | null} value
 * @param {readonly string[]} allowed
 * @param {string} fallback
 */
function resolveModel(value, allowed, fallback) {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (trimmed && allowed.includes(trimmed)) return trimmed;
  return fallback;
}

export function resolveAdminModel(requestedModel) {
  const envModel = process.env.OPENAI_MODEL;
  if (requestedModel) {
    return resolveModel(requestedModel, ADMIN_CHAT_MODELS, DEFAULT_ADMIN_MODEL);
  }
  return resolveModel(envModel, ADMIN_CHAT_MODELS, DEFAULT_ADMIN_MODEL);
}

export function resolveVisitorModel() {
  return resolveModel(
    process.env.OPENAI_VISITOR_MODEL,
    VISITOR_CHAT_MODELS,
    DEFAULT_VISITOR_MODEL
  );
}
