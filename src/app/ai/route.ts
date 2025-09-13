import { NextRequest, NextResponse } from "next/server";
import { generateText } from 'ai';
import { openRouter } from "@/ai/open-router";

export async function GET(request: NextRequest) {
    const result = await generateText({
        model: openRouter.chat('openai/chatgpt-4o-latest'),
        prompt: 'Traduza "Hello World" para português',
        system: 'Você é uma AI especialista em tradução, sempre retorne a maneira mais sucinta possível.'
    })

    return NextResponse.json({ message: result.text })
}