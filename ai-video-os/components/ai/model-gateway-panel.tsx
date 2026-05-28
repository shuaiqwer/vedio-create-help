"use client";

import { FormEvent, useEffect, useState } from "react";

import {
  AI_PROVIDER_LABELS,
  type AiProvider,
  DEFAULT_LOCAL_AI_BASE_URL,
  pickDefaultModel
} from "@/lib/ai";
import { useStudioStore } from "@/stores/use-studio-store";

type AiResponse = {
  provider: AiProvider;
  model: string;
  output: string;
};

type AiModelsResponse = {
  provider: AiProvider;
  models: string[];
};

export function ModelGatewayPanel() {
  const {
    aiProvider,
    localAiBaseUrl,
    localAiModel,
    openAiModel,
    setAiProvider,
    setLocalAiBaseUrl,
    setLocalAiModel,
    setOpenAiModel
  } = useStudioStore();

  const [systemPrompt, setSystemPrompt] = useState(
    "你是一名企业级视频工作流 AI 助手，输出时优先给出清晰、可执行的镜头或文案建议。"
  );
  const [userPrompt, setUserPrompt] = useState(
    "为一支 15 秒耳机广告生成 3 条不同风格的开场旁白，每条都要带一句导演意图说明。"
  );
  const [response, setResponse] = useState<AiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modelOptions, setModelOptions] = useState<Record<AiProvider, string[]>>({
    local: localAiModel ? [localAiModel] : [],
    openai: openAiModel ? [openAiModel] : []
  });
  const [modelsLoading, setModelsLoading] = useState(false);
  const [modelsError, setModelsError] = useState<string | null>(null);

  const currentModel = aiProvider === "local" ? localAiModel : openAiModel;
  const currentModels = modelOptions[aiProvider];

  useEffect(() => {
    let isCancelled = false;

    async function loadModels() {
      setModelsLoading(true);
      setModelsError(null);

      try {
        const searchParams = new URLSearchParams({ provider: aiProvider });

        if (aiProvider === "local") {
          searchParams.set("baseUrl", localAiBaseUrl || DEFAULT_LOCAL_AI_BASE_URL);
        }

        const res = await fetch(`/api/ai/models?${searchParams.toString()}`, {
          cache: "no-store"
        });
        const data = (await res.json()) as AiModelsResponse | { error?: string };

        if (!res.ok) {
          throw new Error("error" in data && data.error ? data.error : "拉取模型列表失败");
        }

        if (isCancelled) {
          return;
        }

        const models = (data as AiModelsResponse).models;

        setModelOptions((current) => ({
          ...current,
          [aiProvider]: models
        }));

        if (!models.length) {
          return;
        }

        if (aiProvider === "local") {
          if (!models.includes(localAiModel)) {
            setLocalAiModel(models[0]);
          }

          return;
        }

        if (!models.includes(openAiModel)) {
          setOpenAiModel(models[0]);
        }
      } catch (requestError) {
        if (isCancelled) {
          return;
        }

        setModelOptions((current) => ({
          ...current,
          [aiProvider]: currentModel ? [currentModel] : current[aiProvider]
        }));
        setModelsError(requestError instanceof Error ? requestError.message : "拉取模型列表失败");
      } finally {
        if (!isCancelled) {
          setModelsLoading(false);
        }
      }
    }

    loadModels();

    return () => {
      isCancelled = true;
    };
  }, [aiProvider, localAiBaseUrl, localAiModel, openAiModel, currentModel, setLocalAiModel, setOpenAiModel]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          provider: aiProvider,
          model: currentModel,
          baseUrl: localAiBaseUrl,
          systemPrompt,
          prompt: userPrompt
        })
      });

      const data = (await res.json()) as AiResponse | { error?: string };

      if (!res.ok) {
        throw new Error("error" in data && data.error ? data.error : "请求失败");
      }

      setResponse(data as AiResponse);
    } catch (requestError) {
      setResponse(null);
      setError(requestError instanceof Error ? requestError.message : "请求失败");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleProviderChange(provider: AiProvider) {
    setAiProvider(provider);

    if (provider === "local" && !localAiModel) {
      setLocalAiModel(pickDefaultModel("local"));
    }

    if (provider === "openai" && !openAiModel) {
      setOpenAiModel(pickDefaultModel("openai"));
    }
  }

  return (
    <section className="grid gap-6 2xl:grid-cols-[1.08fr_0.92fr]">
      <form className="panel p-5 lg:p-6" onSubmit={handleSubmit}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="eyebrow">Model Gateway</p>
            <h3 className="mt-2 panel-title">切换本地 AI 或 OpenAI</h3>
          </div>
          <span className="chip border-accent/30 bg-accent/10 text-accent">
            {AI_PROVIDER_LABELS[aiProvider]}
          </span>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {(["local", "openai"] as AiProvider[]).map((provider) => (
            <button
              key={provider}
              type="button"
              onClick={() => handleProviderChange(provider)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                aiProvider === provider
                  ? "border-accent/40 bg-accent/14 text-white"
                  : "border-white/10 bg-white/[0.04] text-white/62 hover:border-white/20"
              }`}
            >
              {AI_PROVIDER_LABELS[provider]}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <label className="space-y-2 text-sm text-white/68">
            <span className="block text-white/45">模型</span>
            <select
              value={currentModel}
              disabled={!currentModels.length || modelsLoading}
              onChange={(event) => {
                if (aiProvider === "local") {
                  setLocalAiModel(event.target.value);
                  return;
                }

                setOpenAiModel(event.target.value);
              }}
              className="w-full rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition focus:border-accent/40"
            >
              {currentModels.length ? (
                currentModels.map((model) => (
                  <option key={model} value={model}>
                    {model}
                  </option>
                ))
              ) : (
                <option value="">{modelsLoading ? "正在拉取模型..." : "暂无可用模型"}</option>
              )}
            </select>
          </label>

          <label className="space-y-2 text-sm text-white/68">
            <span className="block text-white/45">
              {aiProvider === "local" ? "本地服务地址" : "OpenAI 认证方式"}
            </span>
            {aiProvider === "local" ? (
              <input
                value={localAiBaseUrl}
                onChange={(event) => setLocalAiBaseUrl(event.target.value)}
                placeholder={DEFAULT_LOCAL_AI_BASE_URL}
                className="w-full rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-white/28 focus:border-accent/40"
              />
            ) : (
              <div className="rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-3 text-white/58">
                使用服务器环境变量 OPENAI_API_KEY
              </div>
            )}
          </label>
        </div>

        <label className="mt-4 block space-y-2 text-sm text-white/68">
          <span className="block text-white/45">System Prompt</span>
          <textarea
            value={systemPrompt}
            onChange={(event) => setSystemPrompt(event.target.value)}
            rows={4}
            className="w-full rounded-[20px] border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-white/28 focus:border-accent/40"
          />
        </label>

        <label className="mt-4 block space-y-2 text-sm text-white/68">
          <span className="block text-white/45">Prompt</span>
          <textarea
            value={userPrompt}
            onChange={(event) => setUserPrompt(event.target.value)}
            rows={6}
            className="w-full rounded-[20px] border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-white/28 focus:border-accent/40"
          />
        </label>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={isSubmitting || !currentModel}
            className="rounded-full border border-accent/40 bg-accent/15 px-5 py-3 text-sm font-medium text-white transition hover:bg-accent/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "请求中..." : "发送测试请求"}
          </button>
          <span className="text-sm text-white/45">
            Local AI 默认走 Ollama 原生接口，也兼容你手动填入的本地服务地址。
          </span>
          {modelsLoading ? <span className="text-sm text-white/45">正在同步模型列表...</span> : null}
        </div>
      </form>

      <aside className="space-y-6">
        <div className="panel p-5 lg:p-6">
          <p className="eyebrow">Connection Notes</p>
          <h3 className="mt-2 panel-title">接入说明</h3>
          <div className="mt-5 space-y-3 text-sm leading-6 text-white/58">
            <div className="rounded-[22px] bg-white/[0.03] p-4">
              Local AI: 默认地址是 {DEFAULT_LOCAL_AI_BASE_URL}，直接兼容 Ollama 的原生 API。
            </div>
            <div className="rounded-[22px] bg-white/[0.03] p-4">
              OpenAI: 服务器端读取 OPENAI_API_KEY，不在浏览器暴露密钥。
            </div>
            <div className="rounded-[22px] bg-white/[0.03] p-4">
              统一入口是 /api/ai/chat，后续接脚本生成、分镜生成和批量任务时可复用这一层。
            </div>
          </div>
        </div>

        <div className="panel p-5 lg:p-6">
          <p className="eyebrow">Latest Response</p>
          <h3 className="mt-2 panel-title">模型返回结果</h3>

          {modelsError ? (
            <div className="mt-5 rounded-[22px] border border-amber-400/20 bg-amber-500/10 p-4 text-sm leading-6 text-amber-100">
              {modelsError}
            </div>
          ) : null}

          {error ? (
            <div className="mt-5 rounded-[22px] border border-rose-400/20 bg-rose-500/10 p-4 text-sm leading-6 text-rose-100">
              {error}
            </div>
          ) : null}

          {response ? (
            <div className="mt-5 space-y-4">
              <div className="flex flex-wrap gap-2 text-sm text-white/58">
                <span className="chip">{AI_PROVIDER_LABELS[response.provider]}</span>
                <span className="chip">{response.model}</span>
              </div>
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-[22px] border border-white/8 bg-white/[0.03] p-4 text-sm leading-7 text-white/72">
                {response.output}
              </pre>
            </div>
          ) : (
            <div className="mt-5 rounded-[22px] border border-white/8 bg-white/[0.03] p-4 text-sm leading-6 text-white/45">
              发送一次测试请求后，这里会展示模型返回内容。
            </div>
          )}
        </div>
      </aside>
    </section>
  );
}