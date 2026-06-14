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
    const { image, mimeType, analysisType } = await request.json();

    if (!image || !mimeType || !analysisType) {
      return NextResponse.json({ error: "Missing image, mimeType or analysisType." }, { status: 400 });
    }

    // Fallback if Gemini is not configured
    if (!apiKey || !ai) {
      const mockResult = getMockAnalysisResult(analysisType);
      return NextResponse.json({ ...mockResult, isDemo: true });
    }

    const model = ai.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const imagePart = {
      inlineData: {
        data: image,
        mimeType: mimeType
      }
    };

    let prompt = '';
    if (analysisType === 'bill') {
      prompt = `You are a utility bill analyst. Extract data from this utility/electricity bill. Return ONLY a JSON string (no markdown ticks or extra text) with this format:
{
  "unitsConsumed": 340,
  "billingPeriod": "October 2026",
  "totalConsumption": 145.50,
  "impactLevel": "Medium",
  "riskScore": 52,
  "detectedConcerns": [
    "High baseline electrical loads",
    "Thermostat setting inefficiencies"
  ],
  "suggestions": [
    "Turn off appliances at the wall to eliminate vampire loads",
    "Replace old lightbulbs with energy-efficient LED equivalents"
  ]
}`;
    } else {
      prompt = `You are an environmental carbon auditor. Analyze this photo (e.g., waste, traffic, appliances, factory). Determine the carbon impact and sustainability concerns. Return ONLY a JSON string (no markdown ticks or extra text) with this format:
{
  "impactLevel": "High",
  "riskScore": 85,
  "detectedConcerns": [
    "Heavy plastic packaging waste",
    "Recyclables mixed with landfill waste"
  ],
  "suggestions": [
    "Introduce clear multi-bin recycling stations",
    "Substitute single-use plastics with cardboard/wooden alternatives"
  ]
}`;
    }

    const result = await model.generateContent([prompt, imagePart]);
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
    console.error("Error in AI analysis route:", error);
    try {
      const { analysisType } = await request.clone().json();
      const mockResult = getMockAnalysisResult(analysisType);
      return NextResponse.json({ ...mockResult, isDemo: true, error: "Failed to query Gemini Vision. Loaded offline analyzer." });
    } catch {
      return NextResponse.json({ error: "Failed to parse query." }, { status: 500 });
    }
  }
}

function getMockAnalysisResult(type: 'general' | 'bill') {
  if (type === 'bill') {
    return {
      unitsConsumed: 280,
      billingPeriod: "Current Month",
      totalConsumption: 112.40,
      impactLevel: "Medium",
      riskScore: 48,
      detectedConcerns: [
        "Moderate AC cooling consumption",
        "Vampire loads on bedroom entertainment units"
      ],
      suggestions: [
        "Increase AC setting to 24°C to save about 12% on cooling costs",
        "Introduce smart power strips to shut down idle chargers",
        "Upgrade kitchen refrigerator seals to optimize thermal efficiency"
      ]
    };
  } else {
    return {
      impactLevel: "High",
      riskScore: 78,
      detectedConcerns: [
        "Mixed single-use plastic disposal issues",
        "Lacking organic waste separation systems"
      ],
      suggestions: [
        "Sort kitchen waste into organic food compost vs recyclable plastics",
        "Switch plastic takeout containers to biodegradable paper boxes",
        "Carry reusable bamboo mugs to avoid cafe disposable cups"
      ]
    };
  }
}
