import { NextRequest, NextResponse } from 'next/server';
import openai from '@/lib/openai';

export async function POST(request: NextRequest) {
  try {
    const { messages, context } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Mensagens são obrigatórias' },
        { status: 400 }
      );
    }

    // Adiciona contexto do app se fornecido
    const systemMessage = {
      role: 'system' as const,
      content: context || 'Você é um assistente útil especializado em saúde do sono e bem-estar.',
    };

    // Cria a conversa com GPT-4o
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [systemMessage, ...messages],
      max_tokens: 1000,
      temperature: 0.8,
    });

    const reply = response.choices[0]?.message?.content || 'Desculpe, não consegui processar sua mensagem.';

    return NextResponse.json({
      success: true,
      reply,
      usage: response.usage,
    });
  } catch (error: any) {
    console.error('Erro no chat:', error);
    return NextResponse.json(
      { error: error.message || 'Erro ao processar a mensagem' },
      { status: 500 }
    );
  }
}
