import { NextResponse } from "next/server";

import {
  type AiProvider,
  DEFAULT_LOCAL_AI_BASE_URL,
  filterOpenAiModelNames,
  normalizeOllamaBaseUrl,
  sortModelNames
} from "@/lib/ai";

function isAiProvider(value: string | null): value is AiProvider {
  return value === "local" || value === "openai";
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const provider = searchParams.get("provider");

  if (!isAiProvider(provider)) {
    return NextResponse.json({ error: "无效的 AI 提供方" }, { status: 400 });
  }

  try {
    if (provider === "openai") {
      const apiKey = process.env.OPENAI_API_KEY;

      if (!apiKey) {
        return NextResponse.json(
          { error: "缺少 OPENAI_API_KEY，无法拉取 OpenAI 模型列表" },
          { status: 400 }
        );
      }

      const upstream = await fetch("https://api.openai.com/v1/models", {
        headers: {
          Authorization: `Bearer ${apiKey}`
        },
        cache: "no-store"
      });

      const payload = (await upstream.json()) as {
        error?: { message?: string };
        data?: Array<{ id?: string }>;
      };

      if (!upstream.ok) {
        return NextResponse.json(
          { error: payload.error?.message || "拉取 OpenAI 模型列表失败" },
          { status: upstream.status }
        );
      }

      const models = filterOpenAiModelNames(
        (payload.data || []).flatMap((item) => (item.id ? [item.id] : []))
      );

      return NextResponse.json({ provider, models });
    }

    const baseUrl = searchParams.get("baseUrl") || DEFAULT_LOCAL_AI_BASE_URL;
    const upstream = await fetch(`${normalizeOllamaBaseUrl(baseUrl)}/api/tags`, {
      headers: process.env.LOCAL_AI_API_KEY
        ? {
            Authorization: `Bearer ${process.env.LOCAL_AI_API_KEY}`
          }
        : undefined,
      cache: "no-store"
    });

    const payload = (await upstream.json()) as {
      error?: string;
      models?: Array<{ name?: string; model?: string }>;
    };

    if (!upstream.ok) {
      return NextResponse.json(
        { error: payload.error || "拉取本地模型列表失败" },
        { status: upstream.status }
      );
    }

    const models = sortModelNames(
      (payload.models || []).flatMap((item) => {
        if (item.name) {
          return [item.name];
        }

        if (item.model) {
          return [item.model];
        }

        return [];
      })
    );

    return NextResponse.json({ provider, models });
  } catch {
    return NextResponse.json({ error: "模型列表请求失败" }, { status: 500 });
  }
}