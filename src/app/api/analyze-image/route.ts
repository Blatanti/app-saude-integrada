import { NextRequest, NextResponse } from 'next/server';
import openai from '@/lib/openai';

export async function POST(request: NextRequest) {
  try {
    const { imageUrl, prompt } = await request.json();

    if (!imageUrl) {
      return NextResponse.json(
        { error: 'URL da imagem é obrigatória' },
        { status: 400 }
      );
    }

    // Analisa a imagem usando GPT-4o Vision
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: prompt || 'Analise esta imagem em detalhes e forneça informações relevantes.',
            },
            {
              type: 'image_url',
              image_url: {
                url: imageUrl,
              },
            },
          ],
        },
      ],
      max_tokens: 1000,
    });

    const analysis = response.choices[0]?.message?.content || 'Não foi possível analisar a imagem.';

    return NextResponse.json({
      success: true,
      analysis,
      usage: response.usage,
    });
  } catch (error: any) {
    console.error('Erro ao analisar imagem:', error);
    return NextResponse.json(
      { error: error.message || 'Erro ao processar a análise' },
      { status: 500 }
    );
  }
}
