import { z } from 'zod'

const envSchema = z.object({
  // Server-side environment variables
  PAYLOAD_SECRET: z.string().min(1),
  DATABASE_URI: z.string().min(1),
  DATABASE_URI_READ_ONLY: z.string().optional(),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  
  // Client-side environment variables
  NEXT_PUBLIC_CLIENT_WEB_URL: z.string().url().optional(),
})

const parseEnv = () => {
  const parsed = envSchema.safeParse(process.env)
  
  if (!parsed.success) {
    console.error('❌ Invalid environment variables:', parsed.error.flatten().fieldErrors)
    throw new Error('Invalid environment variables')
  }
  
  return parsed.data
}

export const envServer = parseEnv()
export const envClient = parseEnv()
