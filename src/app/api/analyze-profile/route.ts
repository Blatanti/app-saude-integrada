import { NextRequest, NextResponse } from 'next/server';
import openai from '@/lib/openai';

export async function POST(request: NextRequest) {
  try {
    const { profileData, analysisType } = await request.json();

    if (!profileData) {
      return NextResponse.json(
        { error: 'Dados do perfil são obrigatórios' },
        { status: 400 }
      );
    }

    // Define o prompt baseado no tipo de análise
    let systemPrompt = 'Você é um especialista em análise de perfis e comportamento do usuário.';
    let userPrompt = `Analise os seguintes dados do perfil:\n\n${JSON.stringify(profileData, null, 2)}`;

    if (analysisType === 'sleep') {
      systemPrompt = 'Você é um especialista em sono e saúde do sono. Analise os dados e forneça recomendações personalizadas.';
      userPrompt += '\n\nForneça uma análise detalhada dos padrões de sono, identifique problemas potenciais e sugira melhorias específicas.';
    } else if (analysisType === 'habits') {
      systemPrompt = 'Você é um especialista em formação de hábitos e produtividade.';
      userPrompt += '\n\nAnalise os hábitos do usuário e forneça insights sobre como melhorá-los.';
    }

    // Analisa o perfil usando GPT-4o
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: userPrompt,
        },
      ],
      max_tokens: 1500,
      temperature: 0.7,
    });

    const analysis = response.choices[0]?.message?.content || 'Não foi possível analisar o perfil.';

    return NextResponse.json({
      success: true,
      analysis,
      usage: response.usage,
    });
  } catch (error: any) {
    console.error('Erro ao analisar perfil:', error);
    return NextResponse.json(
      { error: error.message || 'Erro ao processar a análise' },
      { status: 500 }
    );
  }
}
