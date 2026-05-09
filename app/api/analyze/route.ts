import { NextRequest, NextResponse } from 'next/server';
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

    const response = await fetch('https://api-inference.huggingface.co/models/google/flan-t5-large', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.HF_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: `Review this resume and give score out of 100, list 3 strengths, 3 weaknesses, and 3 suggestions:\n${resumeText.slice(0, 1000)}`,
      }),
    });

    const data = await response.json();
    const result = Array.isArray(data) ? data[0].generated_text : JSON.stringify(data);
    return NextResponse.json({ result });

  } catch (error: any) {
    console.error(error.message);
    return NextResponse.json({ result: 'Error analyzing resume. Try again!' });
  }
}