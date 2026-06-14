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

    const { transport, energy, food, water, shopping, score } = footprint;

    // Fallback locally generated advice if Gemini is not configured
    if (!apiKey || !ai) {
      const fallbackData = generateFallbackRecommendations(footprint);
      return NextResponse.json({ ...fallbackData, isDemo: true });
    }

    const model = ai.getGenerativeModel({ model: 'gemini-2.5-flash' });
    
    const prompt = `You are a professional carbon footprint analyst. Analyze the following monthly carbon emissions data for a user:
- Transport: ${transport} kg CO2
- Energy: ${energy} kg CO2
- Food: ${food} kg CO2
- Water: ${water} kg CO2
- Shopping: ${shopping} kg CO2
- Overall Sustainability Score: ${score}/100

Generate a personalized sustainability advice report. Return your response in STRICT JSON format (do not wrap in markdown, return raw JSON string) with the following structure:
{
  "tips": [
    { "category": "Transport", "title": "...", "description": "...", "impact": "High" },
    { "category": "Energy", "title": "...", "description": "...", "impact": "Medium" },
    { "category": "Food", "title": "...", "description": "...", "impact": "High" }
  ],
  "weeklyTasks": [
    { "day": "Monday", "task": "...", "category": "Transport", "xp": 20 },
    { "day": "Tuesday", "task": "...", "category": "Shopping", "xp": 20 },
    { "day": "Wednesday", "task": "...", "category": "Energy", "xp": 20 },
    { "day": "Thursday", "task": "...", "category": "Food", "xp": 20 },
    { "day": "Friday", "task": "...", "category": "Water", "xp": 20 },
    { "day": "Saturday", "task": "...", "category": "Shopping", "xp": 30 },
    { "day": "Sunday", "task": "...", "category": "Energy", "xp": 10 }
  ]
}
Ensure the tips align with their highest emission categories. Impact must be "High", "Medium", or "Low". All fields must be completed.`;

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
    console.error("Error in AI recommendations API:", error);
    // Fallback on JSON parse error or Gemini network failure
    try {
      const { footprint } = await request.clone().json();
      const fallback = generateFallbackRecommendations(footprint);
      return NextResponse.json({ ...fallback, isDemo: true, error: "Failed to generate AI advice. Used local engine." });
    } catch {
      return NextResponse.json({ error: "Failed to parse query." }, { status: 500 });
    }
  }
}

function generateFallbackRecommendations(footprint: any) {
  const { transport, energy, food, water, shopping } = footprint;
  const tips = [];
  
  // Sort categories by footprint to target highest first
  const items = [
    { name: 'Transport', value: transport },
    { name: 'Energy', value: energy },
    { name: 'Food', value: food },
    { name: 'Water', value: water },
    { name: 'Shopping', value: shopping }
  ].sort((a, b) => b.value - a.value);

  // Top category advice
  if (items[0].name === 'Transport') {
    tips.push({
      category: 'Transport',
      title: 'Optimize Daily Commutes',
      description: 'Your transport emissions represent your largest impact. Switching to public trains/metros or cycling for distances under 5km will slash carbon footprint by up to 80%.',
      impact: 'High'
    });
  } else if (items[0].name === 'Energy') {
    tips.push({
      category: 'Energy',
      title: 'Adopt Smart HVAC Schedules',
      description: 'Electricity consumption represents your largest carbon driver. Set your thermostat/AC to 24°C (75°F) instead of lower levels, saving 6% electricity per degree.',
      impact: 'High'
    });
  } else {
    tips.push({
      category: 'Food',
      title: 'Transition to Plant-Based Meals',
      description: 'Dietary habits represent a key emission factor. Incorporate 3 meat-free days per week to reduce food footprint by 30-50%, favoring locally grown crops.',
      impact: 'High'
    });
  }

  // Second category advice
  if (items[1].name === 'Transport') {
    tips.push({
      category: 'Transport',
      title: 'Carpool & Speed Regulation',
      description: 'Avoid aggressive accelerating and maintain steady highway speeds (around 90 km/h) to improve vehicle fuel efficiency by 15-30%.',
      impact: 'Medium'
    });
  } else if (items[1].name === 'Energy') {
    tips.push({
      category: 'Energy',
      title: 'Eradicate Vampire Power Loss',
      description: 'Turn off heavy chargers, microwave ovens, and entertainment consoles at the wall switch. Vampire load accounts for nearly 10% of standard electric utility bills.',
      impact: 'Medium'
    });
  } else {
    tips.push({
      category: 'Shopping',
      title: 'Practice Minimalist Shopping',
      description: 'Buy clothes and items secondhand, avoid fast-fashion products, and prioritize zero-waste options to eliminate raw materials production emissions.',
      impact: 'Medium'
    });
  }

  // General lifestyle tip
  tips.push({
    category: 'Water',
    title: 'Install Aerators on Taps',
    description: 'Shower flow restrictors and tap aerators reduce water consumption by 30-50%, lowering municipal water pumping and heating grid electrical demands.',
    impact: 'Low'
  });

  const weeklyTasks = [
    { id: 'wt_1', day: 'Monday', task: 'Walk or bike for travel distances under 3km', category: 'Transport', completed: false, xp: 20 },
    { id: 'wt_2', day: 'Tuesday', task: 'Avoid all single-use plastics', category: 'Shopping', completed: false, xp: 20 },
    { id: 'wt_3', day: 'Wednesday', task: 'Unplug chargers and appliances when not in use', category: 'Energy', completed: false, xp: 20 },
    { id: 'wt_4', day: 'Thursday', task: 'Eat 100% plant-based (vegan/vegetarian) meals today', category: 'Food', completed: false, xp: 20 },
    { id: 'wt_5', day: 'Friday', task: 'Turn off the water tap while brushing teeth', category: 'Water', completed: false, xp: 20 },
    { id: 'wt_6', day: 'Saturday', task: 'Sort household waste into recyclables and organic compost', category: 'Shopping', completed: false, xp: 30 },
    { id: 'wt_7', day: 'Sunday', task: 'Review weekly carbon consumption stats', category: 'Energy', completed: false, xp: 10 },
  ];

  return { tips, weeklyTasks };
}
