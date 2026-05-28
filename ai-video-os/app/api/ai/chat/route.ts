import { NextResponse } from "next/server";

import {
  type AiProvider,
  DEFAULT_LOCAL_AI_BASE_URL,
  normalizeAiBaseUrl,
  normalizeOllamaBaseUrl,
  readMessageContent
} from "@/lib/ai";

type AiRequestBody = {
  provider?: AiProvider;
  model?: string;
  baseUrl?: string;
  systemPrompt?: string;
  prompt?: string;
};

function isAiProvider(value: unknown): value is AiProvider {
  return value === "local" || value === "openai";
}

function buildEndpoint(provider: AiProvider, baseUrl?: string) {
  if (provider === "openai") {
    return "https://api.openai.com/v1/chat/completions";
  }

  return `${normalizeOllamaBaseUrl(baseUrl || DEFAULT_LOCAL_AI_BASE_URL)}/api/chat`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AiRequestBody;

    if (!isAiProvider(body.provider)) {
      return NextResponse.json({ error: "无效的 AI 提供方" }, { status: 400 });
    }

    if (!body.model?.trim() || !body.prompt?.trim()) {
      return NextResponse.json({ error: "模型和 Prompt 不能为空" }, { status: 400 });
    }

    const provider = body.provider;
    const endpoint = buildEndpoint(provider, body.baseUrl);
    const headers: Record<string, string> = {
      "Content-Type": "application/json"
    };

    if (provider === "openai") {
      const apiKey = process.env.OPENAI_API_KEY;

      if (!apiKey) {
        return NextResponse.json(
          { error: "缺少 OPENAI_API_KEY，无法调用 OpenAI" },
          { status: 400 }
        );
      }

      headers.Authorization = `Bearer ${apiKey}`;
    } else if (process.env.LOCAL_AI_API_KEY) {
      headers.Authorization = `Bearer ${process.env.LOCAL_AI_API_KEY}`;
    }

    const upstream = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(
        provider === "openai"
          ? {
              model: body.model,
              temperature: 0.7,
              messages: [
                ...(body.systemPrompt?.trim()
                  ? [{ role: "system", content: body.systemPrompt.trim() }]
                  : []),
                { role: "user", content: body.prompt.trim() }
              ]
            }
          : {
              model: body.model,
              stream: false,
              options: {
                temperature: 0.7
              },
              messages: [
                ...(body.systemPrompt?.trim()
                  ? [{ role: "system", content: body.systemPrompt.trim() }]
                  : []),
                { role: "user", content: body.prompt.trim() }
              ]
            }
      )
    });

    const payload = (await upstream.json()) as {
      error?: { message?: string } | string;
      choices?: Array<{ message?: { content?: unknown } }>;
      message?: { content?: unknown };
    };

    if (!upstream.ok) {
      return NextResponse.json(
        {
          error:
            typeof payload.error === "string"
              ? payload.error
              : payload.error?.message || "上游 AI 服务请求失败"
        },
        { status: upstream.status }
      );
    }

    const output =
      provider === "openai"
        ? readMessageContent(payload.choices?.[0]?.message?.content)
        : readMessageContent(payload.message?.content);

    return NextResponse.json({
      provider,
      model: body.model.trim(),
      output: output || "模型已返回，但未解析到文本内容。"
    });
  } catch {
    return NextResponse.json({ error: "AI 请求处理失败" }, { status: 500 });
  }
}