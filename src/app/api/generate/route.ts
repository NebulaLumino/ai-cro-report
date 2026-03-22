import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || "sk-48987c1a1dc246ecb1b52a01647e8b16",
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { funnelStage, conversionRate, trafficVolume, bounceRate, topPages } = await req.json();

    const prompt = `You are an expert conversion rate optimization analyst. Generate a comprehensive CRO report based on:

- Funnel Stage: ${funnelStage}
- Current Conversion Rate: ${conversionRate}
- Traffic Volume: ${trafficVolume}
- Bounce Rate: ${bounceRate}
- Top Pages: ${topPages}

Create a comprehensive CRO report including:
1. Executive Summary
2. Drop-off Analysis (where users leave, at which stage)
3. Persona Impact Assessment (which user types are most affected)
4. 5 Prioritized Recommendations (ranked by impact vs. effort)
5. Estimated Uplift per Change (quantified improvement potential)
6. Quick Wins (implement immediately, low effort)
7. Major Tests (higher effort, bigger potential)
8. Implementation Roadmap (week-by-week plan)
9. KPIs to Monitor

Format as a professional markdown report with clear sections and actionable insights.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are an expert CRO analyst. Create data-driven, actionable conversion rate optimization reports.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.5,
      max_tokens: 3000,
    });

    const generatedContent =
      completion.choices[0]?.message?.content || "No output generated.";
    return NextResponse.json({ result: generatedContent });
  } catch (error: unknown) {
    console.error("Error generating CRO report:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate report" },
      { status: 500 }
    );
  }
}
