import rawQuestions from '@content/quizzes/geography-basic.json'
import type { AgeGroupKey } from '@shared/constants'
import { AGE_GROUPS } from '@shared/constants'
import type { QuizQuestion } from './quizStore'

interface RawQuestion {
  id: string
  countryCode: string
  minAge: number
  maxAge: number
  question: string
  emoji: string
  options: string[]
  correctIndex: number
  explanation: string
}

const ALL_QUESTIONS: RawQuestion[] = rawQuestions as RawQuestion[]

export interface LoadedQuestion extends QuizQuestion {
  emoji: string
  explanation: string
}

export function getQuestionsForCountry(
  countryCode: string,
  ageGroup: AgeGroupKey | null
): LoadedQuestion[] {
  const group = ageGroup ? AGE_GROUPS[ageGroup] : null

  return ALL_QUESTIONS
    .filter(q => q.countryCode === countryCode.toUpperCase())
    .filter(q => !group || (q.maxAge >= group.min && q.minAge <= group.max))
    .map(q => ({
      id: q.id,
      text: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      countryCode: q.countryCode,
      minAge: q.minAge,
      maxAge: q.maxAge,
      emoji: q.emoji,
      explanation: q.explanation,
    }))
}

export function getAllQuestions(ageGroup: AgeGroupKey | null): LoadedQuestion[] {
  const group = ageGroup ? AGE_GROUPS[ageGroup] : null
  return ALL_QUESTIONS
    .filter(q => !group || (q.maxAge >= group.min && q.minAge <= group.max))
    .map(q => ({
      id: q.id,
      text: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      countryCode: q.countryCode,
      minAge: q.minAge,
      maxAge: q.maxAge,
      emoji: q.emoji,
      explanation: q.explanation,
    }))
}

export function getRandomQuestion(ageGroup: AgeGroupKey | null): LoadedQuestion | null {
  const group = ageGroup ? AGE_GROUPS[ageGroup] : null
  const eligible = ALL_QUESTIONS.filter(
    q => !group || (q.maxAge >= group.min && q.minAge <= group.max)
  )
  if (eligible.length === 0) return null
  const raw = eligible[Math.floor(Math.random() * eligible.length)]
  return {
    id: raw.id,
    text: raw.question,
    options: raw.options,
    correctIndex: raw.correctIndex,
    countryCode: raw.countryCode,
    minAge: raw.minAge,
    maxAge: raw.maxAge,
    emoji: raw.emoji,
    explanation: raw.explanation,
  }
}
