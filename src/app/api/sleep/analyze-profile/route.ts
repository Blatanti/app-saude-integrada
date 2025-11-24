import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { sleep_time, wake_time, time_to_sleep, night_wakeups, coffee_cups, screen_usage } = body

    // Validação básica
    if (!sleep_time || !wake_time || !time_to_sleep || !night_wakeups || !coffee_cups || !screen_usage) {
      return NextResponse.json(
        { error: 'Dados incompletos' },
        { status: 400 }
      )
    }

    // Verificar se a API key está configurada
    if (!process.env.OPENAI_API_KEY) {
      console.error('OPENAI_API_KEY não configurada')
      return NextResponse.json(
        { error: 'Configuração da API ausente' },
        { status: 500 }
      )
    }

    console.log('Iniciando análise de sono...')

    // 1. CALCULAR SLEEP SCORE
    const scorePrompt = `Você é um avaliador profissional de sono.

Receba os dados do quiz abaixo:

Dorme: ${sleep_time}
Acorda: ${wake_time}
Tempo que leva para pegar no sono (minutos): ${time_to_sleep}
Despertares durante a noite: ${night_wakeups}
Café por dia: ${coffee_cups}
Usa telas antes de dormir: ${screen_usage}

Calcule uma nota de sono (Sleep Score) de 0 a 100:

Regularidade do horário (0–20):
- Horários consistentes = 20
- Muito irregulares = 5

Tempo para dormir (0–20):
- < 20 min = 20
- 20–40 min = 12
- > 40 min = 5

Despertares noturnos (0–20):
- 0 = 20
- 1–2 = 12
- 3+ = 5

Café (0–20):
- 0–1 = 20
- 2–3 = 12
- 4+ = 5

Uso de telas (0–20):
- Não = 20
- Sim = 5

Retorne APENAS JSON válido:
{
  "sleep_score": 0,
  "regularidade": 0,
  "tempo_para_dormir": 0,
  "despertares": 0,
  "cafe": 0,
  "telas": 0
}`

    console.log('Calculando sleep score...')
    const scoreResponse = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: scorePrompt }],
      response_format: { type: 'json_object' },
      temperature: 0.3
    })

    const scoreData = JSON.parse(scoreResponse.choices[0].message.content || '{}')
    console.log('Sleep score calculado:', scoreData.sleep_score)

    // 2. GERAR INSIGHTS
    const insightsPrompt = `Você é um especialista em medicina do sono.

Com base no perfil:

Dorme: ${sleep_time}
Acorda: ${wake_time}
Tempo para dormir: ${time_to_sleep} minutos
Despertares: ${night_wakeups}
Café por dia: ${coffee_cups}
Usa telas: ${screen_usage}
Sleep Score: ${scoreData.sleep_score}

Gere até 4 insights curtos e diretos:
- Explique por que a nota ficou assim
- Aponte hábitos que prejudicam
- Recomende pequenas mudanças práticas

Retorne APENAS JSON válido:
{
  "insights": [
    "texto 1",
    "texto 2",
    "texto 3",
    "texto 4"
  ]
}`

    console.log('Gerando insights...')
    const insightsResponse = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: insightsPrompt }],
      response_format: { type: 'json_object' },
      temperature: 0.7
    })

    const insightsData = JSON.parse(insightsResponse.choices[0].message.content || '{}')
    console.log('Insights gerados:', insightsData.insights?.length || 0)

    // 3. CALCULAR HORÁRIOS IDEAIS
    const calculateIdealTimes = (sleepTime: string, wakeTime: string) => {
      const [sleepHour, sleepMin] = sleepTime.split(':').map(Number)
      const [wakeHour, wakeMin] = wakeTime.split(':').map(Number)

      // Ideal para dormir = horário que acorda - 7h30
      let idealSleepHour = wakeHour - 7
      let idealSleepMin = wakeMin - 30
      if (idealSleepMin < 0) {
        idealSleepMin += 60
        idealSleepHour -= 1
      }
      if (idealSleepHour < 0) idealSleepHour += 24

      // Ideal para acordar = horário que dorme + 7h30
      let idealWakeHour = sleepHour + 7
      let idealWakeMin = sleepMin + 30
      if (idealWakeMin >= 60) {
        idealWakeMin -= 60
        idealWakeHour += 1
      }
      if (idealWakeHour >= 24) idealWakeHour -= 24

      return {
        ideal_sleep_time: `${String(idealSleepHour).padStart(2, '0')}:${String(idealSleepMin).padStart(2, '0')}`,
        ideal_wake_time: `${String(idealWakeHour).padStart(2, '0')}:${String(idealWakeMin).padStart(2, '0')}`
      }
    }

    const idealTimes = calculateIdealTimes(sleep_time, wake_time)
    console.log('Horários ideais calculados')

    // 4. GERAR ROTINA NOTURNA
    const routinePrompt = `Você é um especialista em higiene do sono.

Crie uma rotina personalizada baseada em:

Tempo para dormir: ${time_to_sleep}
Despertares: ${night_wakeups}
Café por dia: ${coffee_cups}
Usa telas: ${screen_usage}

Crie 4–6 passos simples, práticos e realistas.

Retorne APENAS JSON válido:
{
  "night_routine": [
    "passo 1",
    "passo 2",
    "passo 3",
    "passo 4",
    "passo 5"
  ]
}`

    console.log('Gerando rotina noturna...')
    const routineResponse = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: routinePrompt }],
      response_format: { type: 'json_object' },
      temperature: 0.7
    })

    const routineData = JSON.parse(routineResponse.choices[0].message.content || '{}')
    console.log('Rotina noturna gerada:', routineData.night_routine?.length || 0)

    // 5. GERAR CHECKLIST
    const checklistPrompt = `Crie um checklist universal com 5 ações essenciais para antes de dormir.

Retorne APENAS JSON válido:
{
  "checklist": [
    "item 1",
    "item 2",
    "item 3",
    "item 4",
    "item 5"
  ]
}`

    console.log('Gerando checklist...')
    const checklistResponse = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: checklistPrompt }],
      response_format: { type: 'json_object' },
      temperature: 0.7
    })

    const checklistData = JSON.parse(checklistResponse.choices[0].message.content || '{}')
    console.log('Checklist gerado:', checklistData.checklist?.length || 0)

    // MONTAR RESPOSTA FINAL
    const finalProfile = {
      sleep_profile: {
        sleep_time,
        wake_time,
        time_to_sleep,
        night_wakeups,
        coffee_cups,
        screen_usage,
        sleep_score: scoreData.sleep_score,
        insights: insightsData.insights || [],
        ideal_sleep_time: idealTimes.ideal_sleep_time,
        ideal_wake_time: idealTimes.ideal_wake_time,
        night_routine: routineData.night_routine || [],
        checklist: checklistData.checklist || []
      }
    }

    console.log('Análise completa!')
    return NextResponse.json(finalProfile)

  } catch (error: any) {
    console.error('Erro detalhado ao analisar perfil de sono:', error)
    console.error('Mensagem:', error?.message)
    console.error('Stack:', error?.stack)
    
    return NextResponse.json(
      { 
        error: 'Erro ao processar análise',
        details: error?.message || 'Erro desconhecido'
      },
      { status: 500 }
    )
  }
}
