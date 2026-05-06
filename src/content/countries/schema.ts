import { z } from 'zod'

const FunFactSchema = z.object({
  id: z.string(),
  text: z.string(),
  minAge: z.number().min(4).max(99),
  maxAge: z.number().min(4).max(99),
  audioFile: z.string().optional(),
})

const LandmarkSchema = z.object({
  id: z.string(),
  nameKey: z.string(),
  lat: z.number(),
  lng: z.number(),
  iconEmoji: z.string(),
})

export const CountryContentSchema = z.object({
  code: z.string().length(2),
  nameKey: z.string(),
  capital: z.string(),
  flagEmoji: z.string(),
  greetingPhrase: z.string(),
  funFacts: z.array(FunFactSchema).min(1),
  landmarks: z.array(LandmarkSchema).default([]),
})

export type CountryContent = z.infer<typeof CountryContentSchema>

export function validateCountryContent(raw: unknown): CountryContent {
  return CountryContentSchema.parse(raw)
}
