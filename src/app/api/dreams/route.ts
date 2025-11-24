import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { openai } from '@/lib/openai'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const userId = searchParams.get('userId')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')

    if (!userId) {
      return NextResponse.json(
        { error: 'userId é obrigatório' },
        { status: 400 }
      )
    }

    let query = supabase
      .from('dreams')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false })

    if (startDate) {
      query = query.gte('date', startDate)
    }
    if (endDate) {
      query = query.lte('date', endDate)
    }

    const { data, error } = await query

    if (error) {
      throw error
    }

    return NextResponse.json({ success: true, data })

  } catch (error) {
    console.error('Erro ao buscar sonhos:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar sonhos' },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      userId,
      date,
      title,
      content,
      emotions,
      tags,
      intensity,
      clarity,
      dreamType,
      analyzeWithAI
    } = body

    if (!userId || !date || !title || !content) {
      return NextResponse.json(
        { error: 'Campos obrigatórios: userId, date, title, content' },
        { status: 400 }
      )
    }

    // Salvar sonho no banco
    const { data: dreamData, error: dreamError } = await supabase
      .from('dreams')
      .insert({
        user_id: userId,
        date,
        title,
        content,
        emotions: emotions || [],
        tags: tags || [],
        intensity,
        clarity,
        dream_type: dreamType
      })
      .select()
      .single()

    if (dreamError) {
      throw dreamError
    }

    let aiAnalysis = null

    // Análise opcional com IA
    if (analyzeWithAI) {
      try {
        const completion = await openai.chat.completions.create({
          model: 'gpt-4o',
          messages: [
            {
              role: 'system',
              content: `Você é um especialista em interpretação de sonhos. Analise o sonho fornecido e retorne insights em formato JSON:
{
  "themes": string[],
  "symbols": { symbol: string, meaning: string }[],
  "emotions": string[],
  "interpretation": string,
  "suggestions": string[]
}`
            },
            {
              role: 'user',
              content: `Analise este sonho:

Título: ${title}
Conteúdo: ${content}
Emoções relatadas: ${emotions?.join(', ') || 'Não especificadas'}
Intensidade: ${intensity}/10
Nitidez: ${clarity}/10

Forneça uma interpretação detalhada e insights sobre possíveis significados.`
            }
          ],
          temperature: 0.8,
          response_format: { type: 'json_object' }
        })

        aiAnalysis = JSON.parse(completion.choices[0].message.content || '{}')
      } catch (aiError) {
        console.error('Erro na análise de IA do sonho:', aiError)
      }
    }

    return NextResponse.json({
      success: true,
      data: dreamData,
      aiAnalysis
    })

  } catch (error) {
    console.error('Erro ao salvar sonho:', error)
    return NextResponse.json(
      { error: 'Erro ao salvar sonho' },
      { status: 500 }
    )
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json()
    const { id, ...updates } = body

    if (!id) {
      return NextResponse.json(
        { error: 'id é obrigatório para atualização' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from('dreams')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      throw error
    }

    return NextResponse.json({ success: true, data })

  } catch (error) {
    console.error('Erro ao atualizar sonho:', error)
    return NextResponse.json(
      { error: 'Erro ao atualizar sonho' },
      { status: 500 }
    )
  }
}
