import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini GenAI client if key is available
const apiKey = process.env.GEMINI_API_KEY || '';
let ai: any = null;

if (apiKey) {
  try {
    ai = new GoogleGenerativeAI(apiKey);
  } catch (err) {
    console.error("Error creating GoogleGenerativeAI client:", err);
  }
}

const SYSTEM_PROMPT = `You are "EcoLens Advisor", a helpful, encouraging, and highly knowledgeable AI sustainability assistant.
Your goal is to guide users to lower their carbon footprints, adopt renewable energy, travel greenly, and reduce waste.
Provide concise, practical, and highly actionable tips. Keep replies short (under 3 paragraphs) and friendly.
If the user asks questions about their footprint calculations, explain in terms of transport, energy, food, water, and shopping.`;

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();
    
    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Messages array is required." }, { status: 400 });
    }

    const latestMessage = messages[messages.length - 1]?.content || '';

    // Fallback if Gemini is not configured
    if (!apiKey || !ai) {
      return NextResponse.json({
        content: getMockBotResponse(latestMessage),
        isDemo: true
      });
    }

    // Call Gemini 2.5 Flash
    // Using generative model
    const model = ai.getGenerativeModel({ 
      model: 'gemini-2.5-flash',
      systemInstruction: SYSTEM_PROMPT
    });

    // Format chat history for Gemini API
    // Gemini chat API uses role: "user" | "model"
    const chatSession = model.startChat({
      history: messages.slice(0, -1).map((msg: any) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      }))
    });

    const result = await chatSession.sendMessage(latestMessage);
    const text = result.response.text();

    return NextResponse.json({
      content: text,
      isDemo: false
    });

  } catch (error: any) {
    console.error("Error in AI Chat API:", error);
    return NextResponse.json({ 
      error: "Error generating response",
      content: "I encountered a minor calculation issue. In the meantime, try walking for short commutes or composting your food scraps!"
    }, { status: 500 });
  }
}

// Simple rule-based mock advisor for offline mode
function getMockBotResponse(query: string): string {
  const q = query.toLowerCase();
  
  if (q.includes('plastic') || q.includes('waste')) {
    return "To tackle plastic waste, start by carrying a reusable water bottle and cloth grocery bag. You can avoid up to 150 single-use plastic items per month, saving roughly 5kg of CO₂ emissions. Also, try looking for local zero-waste stores!";
  }
  if (q.includes('car') || q.includes('drive') || q.includes('travel') || q.includes('flight')) {
    return "Transport accounts for nearly 30% of average carbon emissions. Substituting a car trip with a train reduces emissions by 80%, while bicycling is completely carbon-free! For long distances, choosing economy over business flight seats or combining trips is a great start.";
  }
  if (q.includes('electricity') || q.includes('bill') || q.includes('ac') || q.includes('energy')) {
    return "Heating and cooling are the largest energy consumers in a home. Setting your AC to 24°C (75°F) instead of 18°C saves about 6% in electricity per degree. Unplugging vampire devices (chargers, routers, microwave clocks) can also cut your monthly electric footprint by up to 10%!";
  }
  if (q.includes('food') || q.includes('meat') || q.includes('eat') || q.includes('diet')) {
    return "Eating a plant-based diet is one of the most powerful individual actions. Replacing beef with beans or lentils just three times a week reduces food carbon impact by 50%. Plus, shopping local cuts emissions from food transit distances (food miles)!";
  }
  if (q.includes('water')) {
    return "Water treatment and pumping require heavy electricity. By limiting showers to 5 minutes and turning off the tap while washing dishes, you save hundreds of liters of water weekly, lowering water footprint emissions significantly.";
  }
  
  return "Hello! I am EcoLens AI, your sustainability chatbot. I can help you understand your carbon footprint, optimize electric bill consumption, find green travel routes, or complete gamified challenges. What area of eco-living are you interested in today?";
}
