import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { scrapeWebsiteText } from "@/lib/scrape";
import { buildPrompt } from "@/lib/prompt";
import { AnalysisResult, AnalyzeRequest } from "@/lib/types";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as AnalyzeRequest;
    const { companyName, website, researchGoal } = body;

    if (!companyName || !researchGoal) {
      return NextResponse.json(
        { error: "companyName and researchGoal are required." },
        { status: 400 }
      );
    }

    const websiteText = await scrapeWebsiteText(website);

    const prompt = buildPrompt({
      companyName,
      website,
      websiteText,
      researchGoal,
    });

    const response = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      temperature: 0.3,
      messages: [
        {
          role: "system",
          content: "You are a precise AI market research analyst.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const content = response.choices[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { error: "No response from model." },
        { status: 500 }
      );
    }

    let parsed: AnalysisResult;

    try {
      const cleaned = content
        .trim()
        .replace(/^```json/, "")
        .replace(/^```/, "")
        .replace(/```$/, "")
        .trim();

      parsed = JSON.parse(cleaned) as AnalysisResult;
    } catch (err) {
      console.error("JSON parse error:", err, content);
      return NextResponse.json(
        { error: "Model returned invalid JSON.", raw: content },
        { status: 500 }
      );
    }

    return NextResponse.json({
      result: parsed,
      websiteTextPreview: websiteText.slice(0, 1200),
    });
  } catch (error: any) {
    console.error("Analyze route error:", error);

    if (error?.status === 429 || error?.code === "insufficient_quota") {
      return NextResponse.json(
        {
          error:
            "Your OpenAI API account has insufficient quota. Add billing/credits in the OpenAI platform, then try again.",
        },
        { status: 429 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        {
          error:
            "OPENAI_API_KEY is missing. Add it to .env.local and restart the server.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}