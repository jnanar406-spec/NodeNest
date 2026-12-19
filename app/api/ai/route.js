
import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export const runtime = "nodejs";

const featureInstructions = {
  Summary:
    "Create a clear and well-organized summary of the supplied study material. Include the main concepts and important points.",

  "Important Topics":
    "Identify the most important topics from the supplied study material. Organize them into headings and briefly explain each topic.",

  MCQs:
    "Generate 10 multiple-choice questions based on the supplied study material. Give four options (A, B, C, D) for each question and provide the correct answer with a short explanation.",

  "Exam Questions":
    "Generate 10 useful exam-practice questions based on the supplied study material. Include a suitable mixture of short-answer and long-answer questions.",
};

export async function POST(request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          message: "Gemini API key is missing. Check your .env.local file.",
        },
        { status: 500 }
      );
    }

    const { feature, topic = "", material = "" } =
      await request.json();

    if (!featureInstructions[feature]) {
      return NextResponse.json(
        {
          success: false,
          message: "Please select a valid AI feature.",
        },
        { status: 400 }
      );
    }

    if (typeof topic !== "string" || typeof material !== "string") {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid topic or study material.",
        },
        { status: 400 }
      );
    }

    if (!topic.trim() && !material.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a topic or provide study material.",
        },
        { status: 400 }
      );
    }

    if (topic.length > 500 || material.length > 20000) {
      return NextResponse.json(
        {
          success: false,
          message: "Your input exceeds the allowed character limit.",
        },
        { status: 400 }
      );
    }

    const prompt = `
You are NoteNest AI, a helpful study assistant for college students.

Task:
${featureInstructions[feature]}

Topic:
${topic.trim() || "Use the topic from the supplied study material."}

Study Material:
${material.trim() || "No additional study material was supplied. Use the topic provided."}

Instructions:
- Give accurate, student-friendly answers.
- Use clear headings and numbered lists where appropriate.
- Keep the response relevant to the topic.
- Do not invent information from the supplied study material.
- If the provided material is insufficient, clearly mention that.
`;

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
    });

    const answer = response.text;

    if (!answer) {
      throw new Error("Gemini returned an empty response.");
    }

    return NextResponse.json(
      { success: true, answer },
      { status: 200 }
    );
  } catch (error) {
    console.error("Gemini API error:", {
      message: error.message,
      status: error.status,
      name: error.name,
    });

    const status = error.status || 500;

    let message = error.message || "Unable to generate a response.";

    if (status === 429) {
      message = "Gemini API quota or request limit reached. Please try again later.";
    }

    return NextResponse.json(
      { success: false, message },
      { status: status >= 400 && status <= 599 ? status : 500 }
    );
  }
}
