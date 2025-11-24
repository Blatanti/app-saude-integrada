import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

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
      .from('sleep_data')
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
    console.error('Erro ao buscar dados de sono:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar dados de sono' },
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
      sleepTime,
      wakeTime,
      qualityScore,
      durationMinutes,
      cycles,
      deepSleepPercent,
      lightSleepPercent,
      remSleepPercent,
      awakenings,
      timeToSleepMinutes,
      notes
    } = body

    if (!userId || !date || !sleepTime || !wakeTime) {
      return NextResponse.json(
        { error: 'Campos obrigatórios: userId, date, sleepTime, wakeTime' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from('sleep_data')
      .insert({
        user_id: userId,
        date,
        sleep_time: sleepTime,
        wake_time: wakeTime,
        quality_score: qualityScore,
        duration_minutes: durationMinutes,
        cycles,
        deep_sleep_percent: deepSleepPercent,
        light_sleep_percent: lightSleepPercent,
        rem_sleep_percent: remSleepPercent,
        awakenings: awakenings || 0,
        time_to_sleep_minutes: timeToSleepMinutes,
        notes
      })
      .select()
      .single()

    if (error) {
      throw error
    }

    return NextResponse.json({ success: true, data })

  } catch (error) {
    console.error('Erro ao salvar dados de sono:', error)
    return NextResponse.json(
      { error: 'Erro ao salvar dados de sono' },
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
      .from('sleep_data')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      throw error
    }

    return NextResponse.json({ success: true, data })

  } catch (error) {
    console.error('Erro ao atualizar dados de sono:', error)
    return NextResponse.json(
      { error: 'Erro ao atualizar dados de sono' },
      { status: 500 }
    )
  }
}
