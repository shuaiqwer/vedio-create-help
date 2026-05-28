export type AiProvider = "local" | "openai";

export const AI_PROVIDER_LABELS: Record<AiProvider, string> = {
  local: "Local AI",
  openai: "OpenAI"
};

export const DEFAULT_LOCAL_AI_BASE_URL = "http://127.0.0.1:11434";

export const DEFAULT_LOCAL_AI_MODEL = "deepseek-r1:8b";
export const DEFAULT_OPENAI_MODEL = "gpt-4.1-mini";

export function pickDefaultModel(provider: AiProvider) {
  return provider === "local" ? DEFAULT_LOCAL_AI_MODEL : DEFAULT_OPENAI_MODEL;
}

export function normalizeAiBaseUrl(baseUrl: string) {
  return baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
}

export function normalizeOllamaBaseUrl(baseUrl: string) {
  const normalizedBaseUrl = normalizeAiBaseUrl(baseUrl);

  return normalizedBaseUrl.endsWith("/v1")
    ? normalizedBaseUrl.slice(0, -3)
    : normalizedBaseUrl;
}

export function readMessageContent(content: unknown) {
  if (typeof content === "string") {
    return content;
  }

  if (Array.isArray(content)) {
    return content
      .map((item) => {
        if (typeof item === "string") {
          return item;
        }

        if (
          typeof item === "object" &&
          item !== null &&
          "type" in item &&
          item.type === "text" &&
          "text" in item &&
          typeof item.text === "string"
        ) {
          return item.text;
        }

        return "";
      })
      .join("\n")
      .trim();
  }

  return "";
}

export function sortModelNames(models: string[]) {
  return [...models].sort((left, right) => left.localeCompare(right));
}

export function filterOpenAiModelNames(models: string[]) {
  return sortModelNames(
    models.filter((model) => /^(gpt|o\d|chatgpt)/i.test(model) && !/(audio|realtime|search|transcribe)/i.test(model))
  );
}