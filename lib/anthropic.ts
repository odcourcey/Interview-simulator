import Anthropic from '@anthropic-ai/sdk'

// Server-only singleton — never import this in client components
export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

export const MODEL = 'claude-sonnet-4-6'
