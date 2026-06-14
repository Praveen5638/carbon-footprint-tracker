import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY || '';
let ai: any = null;

if (apiKey) {
  try {
    ai = new GoogleGenerativeAI(apiKey);
  } catch (err) {
    console.error("Error creating GoogleGenerativeAI client:", err);
  }
}

export async function POST(request: Request) {
  try {
    const { footprint } = await request.json();

    if (!footprint) {
      return NextResponse.json({ error: "Footprint record is required." }, { status: 400 });
    }

    const { totalMonthly } = footprint;

    // Fallback if Gemini is not configured
    if (!apiKey || !ai) {
      const mockForecast = generateMockForecast(totalMonthly);
      return NextResponse.json({ ...mockForecast, isDemo: true });
    }

    const model = ai.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const prompt = `You are a carbon forecasting model. Analyze this user's current monthly carbon emissions of ${totalMonthly} kg.
Generate a forecast table for 3 months, 6 months, and 12 months comparing:
1. "Current Lifestyle Projection" (if they keep their habits unchanged)
2. "Improved Lifestyle Projection" (if they follow EcoLens AI suggestions and reduce transport, waste, and electrical loads)

Return your response in STRICT JSON format (no markdown tags, return raw JSON string) with the exact structure:
{
  "forecast": [
    { "months": 3, "currentProjection": 1200, "improvedProjection": 800, "savingPercent": 33 },
    { "months": 6, "currentProjection": 2400, "improvedProjection": 1400, "savingPercent": 41 },
    { "months": 12, "currentProjection": 4800, "improvedProjection": 2600, "savingPercent": 45 }
  ],
  "predictedOffsetTrees": 12,
  "yearsToNeutralize": 1
}
Ensure the projections make mathematical sense (cumulative totals over those months). Projections must be calculated based on the monthly carbon rate of ${totalMonthly} kg.`;

    const result = await model.generateContent(prompt);
    let text = result.response.text();

    // Clean up potential markdown wrapper code fences
    if (text.startsWith('```json')) {
      text = text.substring(7, text.length - 3).trim();
    } else if (text.startsWith('```')) {
      text = text.substring(3, text.length - 3).trim();
    }

    const data = JSON.parse(text);
    return NextResponse.json({ ...data, isDemo: false });

  } catch (error: any) {
    console.error("Error in AI forecasting route:", error);
    try {
      const { footprint } = await request.clone().json();
      const mockForecast = generateMockForecast(footprint.totalMonthly);
      return NextResponse.json({ ...mockForecast, isDemo: true, error: "Failed to generate AI forecast. Used local forecast engine." });
    } catch {
      return NextResponse.json({ error: "Failed to parse query." }, { status: 500 });
    }
  }
}

function generateMockForecast(monthlyCO2: number) {
  // 3 months
  const cur3 = Math.round(monthlyCO2 * 3);
  const imp3 = Math.round(monthlyCO2 * 3 * 0.70); // 30% reduction
  const sav3 = 30;

  // 6 months
  const cur6 = Math.round(monthlyCO2 * 6);
  const imp6 = Math.round(monthlyCO2 * 6 * 0.55); // 45% reduction
  const sav6 = 45;

  // 12 months
  const cur12 = Math.round(monthlyCO2 * 12);
  const imp12 = Math.round(monthlyCO2 * 12 * 0.45); // 55% reduction
  const sav12 = 55;

  const predictedOffsetTrees = Math.round((monthlyCO2 * 12) / 22);

  return {
    forecast: [
      { months: 3, currentProjection: cur3, improvedProjection: imp3, savingPercent: sav3 },
      { months: 6, currentProjection: cur6, improvedProjection: imp6, savingPercent: sav6 },
      { months: 12, currentProjection: cur12, improvedProjection: imp12, savingPercent: sav12 }
    ],
    predictedOffsetTrees,
    yearsToNeutralize: 1
  };
}
