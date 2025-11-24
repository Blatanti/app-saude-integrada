import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { openai } from '@/lib/openai'

export async function POST(req: NextRequest) {
  try {
    const { userId, date } = await req.json()

    if (!userId || !date) {
      return NextResponse.json(
        { error: 'userId e date são obrigatórios' },
        { status: 400 }
      )
    }

    // Buscar dados de sono do usuário (últimos 7 dias)
    const { data: sleepData, error: sleepError } = await supabase
      .from('sleep_data')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false })
      .limit(7)

    if (sleepError) {
      throw sleepError
    }

    if (!sleepData || sleepData.length === 0) {
      return NextResponse.json(
        { error: 'Nenhum dado de sono encontrado para análise' },
        { status: 404 }
      )
    }

    // Preparar dados para análise da IA
    const sleepSummary = sleepData.map(day => ({
      date: day.date,
      quality: day.quality_score,
      duration: day.duration_minutes,
      cycles: day.cycles,
      deepSleep: day.deep_sleep_percent,
      lightSleep: day.light_sleep_percent,
      remSleep: day.rem_sleep_percent,
      awakenings: day.awakenings,
      timeToSleep: day.time_to_sleep_minutes
    }))

    // Calcular médias
    const avgQuality = sleepData.reduce((sum, d) => sum + (d.quality_score || 0), 0) / sleepData.length
    const avgDuration = sleepData.reduce((sum, d) => sum + (d.duration_minutes || 0), 0) / sleepData.length
    const avgAwakenings = sleepData.reduce((sum, d) => sum + d.awakenings, 0) / sleepData.length

    // Análise com OpenAI
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `Você é um especialista em análise de sono. Analise os dados fornecidos e retorne insights detalhados em formato JSON com a seguinte estrutura:
{
  "score": number (0-100),
  "insights": {
    "quality": string,
    "consistency": string,
    "patterns": string[],
    "concerns": string[]
  },
  "recommendations": string[],
  "trends": {
    "improving": boolean,
    "areas": string[]
  }
}`
        },
        {
          role: 'user',
          content: `Analise estes dados de sono dos últimos 7 dias:

Dados diários: ${JSON.stringify(sleepSummary, null, 2)}

Médias:
- Qualidade média: ${avgQuality.toFixed(1)}/100
- Duração média: ${(avgDuration / 60).toFixed(1)} horas
- Despertares médios: ${avgAwakenings.toFixed(1)} por noite

Forneça uma análise completa com insights, recomendações práticas e identificação de tendências.`
        }
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' }
    })

    const analysis = JSON.parse(completion.choices[0].message.content || '{}')

    // Salvar análise no banco
    const { data: savedAnalysis, error: saveError } = await supabase
      .from('sleep_analysis')
      .insert({
        user_id: userId,
        date: date,
        analysis_type: 'weekly_summary',
        insights: analysis.insights,
        recommendations: analysis.recommendations || [],
        score: analysis.score || Math.round(avgQuality)
      })
      .select()
      .single()

    if (saveError) {
      console.error('Erro ao salvar análise:', saveError)
    }

    return NextResponse.json({
      success: true,
      analysis: {
        ...analysis,
        averages: {
          quality: avgQuality,
          duration: avgDuration,
          awakenings: avgAwakenings
        },
        dataPoints: sleepData.length
      },
      saved: !!savedAnalysis
    })

  } catch (error) {
    console.error('Erro na análise de sono:', error)
    return NextResponse.json(
      { error: 'Erro ao processar análise de sono' },
      { status: 500 }
    )
  }
}
