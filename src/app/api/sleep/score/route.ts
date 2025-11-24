import { NextRequest, NextResponse } from 'next/server';

interface SleepQuizData {
  sleep_time: string;
  wake_time: string;
  time_to_sleep: number;
  night_wakeups: number;
  coffee_cups: number;
  screen_usage: boolean | string;
}

interface SleepScoreResult {
  sleep_score: number;
  regularidade: number;
  tempo_para_dormir: number;
  despertares: number;
  cafe: number;
  telas: number;
}

export async function POST(request: NextRequest) {
  try {
    const data: SleepQuizData = await request.json();

    // Validação básica
    if (!data.sleep_time || !data.wake_time || data.time_to_sleep === undefined || 
        data.night_wakeups === undefined || data.coffee_cups === undefined || 
        data.screen_usage === undefined) {
      return NextResponse.json(
        { error: 'Dados incompletos. Todos os campos são obrigatórios.' },
        { status: 400 }
      );
    }

    // Calcular pontuações individuais
    const regularidade = calculateRegularidade(data.sleep_time, data.wake_time);
    const tempo_para_dormir = calculateTempoParaDormir(data.time_to_sleep);
    const despertares = calculateDespertares(data.night_wakeups);
    const cafe = calculateCafe(data.coffee_cups);
    const telas = calculateTelas(data.screen_usage);

    // Calcular Sleep Score total
    const sleep_score = regularidade + tempo_para_dormir + despertares + cafe + telas;

    const result: SleepScoreResult = {
      sleep_score,
      regularidade,
      tempo_para_dormir,
      despertares,
      cafe,
      telas
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error('Erro ao calcular Sleep Score:', error);
    return NextResponse.json(
      { error: 'Erro ao processar dados do quiz' },
      { status: 500 }
    );
  }
}

// Regularidade do horário (0–20)
function calculateRegularidade(sleep_time: string, wake_time: string): number {
  // Horários consistentes = 20
  // Muito irregulares = 5
  
  // Análise simplificada: verifica se os horários estão em faixas "saudáveis"
  const sleepHour = parseInt(sleep_time.split(':')[0]);
  const wakeHour = parseInt(wake_time.split(':')[0]);
  
  // Horário ideal de dormir: 21h-23h
  // Horário ideal de acordar: 6h-8h
  const isSleepTimeGood = sleepHour >= 21 || sleepHour <= 1;
  const isWakeTimeGood = wakeHour >= 6 && wakeHour <= 8;
  
  if (isSleepTimeGood && isWakeTimeGood) {
    return 20; // Horários consistentes e saudáveis
  } else if (isSleepTimeGood || isWakeTimeGood) {
    return 12; // Parcialmente bom
  } else {
    return 5; // Muito irregulares
  }
}

// Tempo para dormir (0–20)
function calculateTempoParaDormir(minutes: number): number {
  if (minutes < 20) {
    return 20;
  } else if (minutes >= 20 && minutes <= 40) {
    return 12;
  } else {
    return 5;
  }
}

// Despertares noturnos (0–20)
function calculateDespertares(wakeups: number): number {
  if (wakeups === 0) {
    return 20;
  } else if (wakeups >= 1 && wakeups <= 2) {
    return 12;
  } else {
    return 5;
  }
}

// Café (0–20)
function calculateCafe(cups: number): number {
  if (cups >= 0 && cups <= 1) {
    return 20;
  } else if (cups >= 2 && cups <= 3) {
    return 12;
  } else {
    return 5;
  }
}

// Uso de telas (0–20)
function calculateTelas(usage: boolean | string): number {
  const usesScreen = typeof usage === 'string' 
    ? usage.toLowerCase() === 'sim' || usage.toLowerCase() === 'yes' || usage.toLowerCase() === 'true'
    : usage;
    
  return usesScreen ? 5 : 20;
}
