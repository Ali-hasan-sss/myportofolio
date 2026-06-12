export const ASSISTANT_MODELS = [
  { id: "gpt-4o", label: "GPT-4o" },
  { id: "gpt-4o-mini", label: "GPT-4o mini" },
  { id: "gpt-4-turbo", label: "GPT-4 Turbo" },
  { id: "o3-mini", label: "o3-mini" },
] as const;

export type AssistantModelId = (typeof ASSISTANT_MODELS)[number]["id"];

export const DEFAULT_ASSISTANT_MODEL: AssistantModelId = "gpt-4o";

export const ASSISTANT_MODEL_STORAGE_KEY = "assistant-selected-model";

export function getAssistantModelLabel(id: string): string {
  return ASSISTANT_MODELS.find((m) => m.id === id)?.label ?? id;
}
