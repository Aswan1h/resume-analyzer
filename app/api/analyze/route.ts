import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { extractText } from 'unpdf';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;

    let resumeText = '';
    if (file.type === 'application/pdf') {
      const buffer = await file.arrayBuffer();
      const { text } = await extractText(new Uint8Array(buffer), { mergePages: true });
      resumeText = text;
    } else {
      resumeText = await file.text();
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `
You are an expert resume reviewer. Analyze this resume and give feedback in this exact format:

OVERALL SCORE: X/100

STRENGTHS:
- Point 1
- Point 2
- Point 3

WEAKNESSES:
- Point 1
- Point 2
- Point 3

MISSING KEYWORDS:
- Point 1
- Point 2

SUGGESTIONS TO IMPROVE:
- Point 1
- Point 2
- Point 3

Here is the resume:
${resumeText}
    `;

    const result = await model.generateContent(prompt);
    const reply = result.response.text();
    return NextResponse.json({ result: reply });

  } catch (error: any) {
    console.error(error.message);
    return NextResponse.json({ result: 'Error analyzing resume. Try again!' });
  }
}