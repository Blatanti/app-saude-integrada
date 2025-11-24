import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'userId é obrigatório' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from('night_routines')
      .select('*')
      .eq('user_id', userId)
      .order('order_index', { ascending: true })

    if (error) {
      throw error
    }

    return NextResponse.json({ success: true, data })

  } catch (error) {
    console.error('Erro ao buscar rotinas:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar rotinas' },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { userId, title, time, orderIndex } = body

    if (!userId || !title || !time) {
      return NextResponse.json(
        { error: 'Campos obrigatórios: userId, title, time' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from('night_routines')
      .insert({
        user_id: userId,
        title,
        time,
        order_index: orderIndex,
        completed: false
      })
      .select()
      .single()

    if (error) {
      throw error
    }

    return NextResponse.json({ success: true, data })

  } catch (error) {
    console.error('Erro ao criar rotina:', error)
    return NextResponse.json(
      { error: 'Erro ao criar rotina' },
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
      .from('night_routines')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      throw error
    }

    return NextResponse.json({ success: true, data })

  } catch (error) {
    console.error('Erro ao atualizar rotina:', error)
    return NextResponse.json(
      { error: 'Erro ao atualizar rotina' },
      { status: 500 }
    )
  }
}
