export interface ExerciseResult {
  periodLength: number
  trainingDays: number
  target: number
  average: number
  success: boolean
  rating: 1 | 2 | 3
  ratingDescription: string
  dailyHours: number[]
}

function validateHoursArray(hours: unknown): asserts hours is number[] {
  if (!Array.isArray(hours)) throw new Error('hours debe ser un array de números')
  if (hours.length !== 7) throw new Error('hours debe contener exactamente 7 elementos')
  for (const h of hours) {
    if (typeof h !== 'number' || !Number.isFinite(h) || h < 0)
      throw new Error('cada elemento de hours debe ser un número no negativo')
  }
}

function validateTarget(target: unknown): asserts target is number {
  if (typeof target !== 'number' || !Number.isFinite(target) || target < 0)
    throw new Error('target debe ser un número no negativo')
}

export function calculateExercises(dailyHours: number[], target: number): ExerciseResult {
  validateHoursArray(dailyHours)
  validateTarget(target)

  const periodLength = dailyHours.length
  const trainingDays = dailyHours.filter(h => h > 0).length
  const totalHours = dailyHours.reduce((s, h) => s + h, 0)
  const average = totalHours / periodLength
  const success = average >= target

  let rating: 1 | 2 | 3 = 1
  let ratingDescription = ''

  if (average >= target) {
    rating = 3
    ratingDescription = 'Excelente, objetivo alcanzado o superado'
  } else if (average >= 0.75 * target) {
    rating = 2
    ratingDescription = 'Bien, cerca del objetivo pero aún puede mejorar'
  } else {
    rating = 1
    ratingDescription = 'Insuficiente, necesitas aumentar la actividad'
  }

  return {
    periodLength,
    trainingDays,
    target,
    average,
    success,
    rating,
    ratingDescription,
    dailyHours
  }
}
