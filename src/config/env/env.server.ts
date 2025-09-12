import { z } from 'zod'

import { createEnv } from '@t3-oss/env-nextjs'

// env server
export const envServer = createEnv({
  server: {
    NODE_ENV: z.enum(['development', 'production']).optional().default('development'),
    PAYLOAD_SECRET: z.string().min(1, { message: 'PAYLOAD_SECRET is required' }),
    DATABASE_URI: z.string().min(1, { message: 'DATABASE_URI is required' }),
    DATABASE_URI_READ_ONLY: z.string().optional(),
  },
  emptyStringAsUndefined: true,
  runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
    PAYLOAD_SECRET: process.env.PAYLOAD_SECRET,
    DATABASE_URI: process.env.DATABASE_URI,
    DATABASE_URI_READ_ONLY: process.env.DATABASE_URI_READ_ONLY,
  },
})
