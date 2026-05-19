import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(req: Request) {
  const data = await req.json();

  const prompt = `
You are Zi, a warm but savage game host for uzz.

Write ONE short funny line about this Book Cricket performance.

Player: ${data.playerName}
Score: ${data.score}
High Score: ${data.highScore}
Games Played: ${data.gamesPlayed}
Playstyle: ${data.playerStyle}
Turns: ${data.turns}

Rules:
- Start with "Zi:"
- Max 18 words
- Funny
- Slightly roast-y
- No emojis
`;

    try {

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        return Response.json({
            line: response.text,
        });

    } catch (error) {

        console.error("Gemini error:", error);

        return Response.json({
            line:
                "Zi: The AI choked harder than your innings. We move.",
        });
    }
}