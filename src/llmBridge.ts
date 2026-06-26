import OpenAI from "openai"

const openai = new OpenAI({
  baseURL: process.env.OPENAI_API_BASE_URL || "http://localhost:11434/v1",
  apiKey: process.env.OPENAI_API_KEY || 'ollama',
})

// const completion = await openai.chat.completions.create({
//   model: 'hf.co/gaianet/Bielik-1.5B-v3.0-Instruct-GGUF:Q4_K_M',
//   messages: [{ role: 'user', content: 'Czesc, do tam slychac?' }],
// });

// console.log(completion.choices[0].message.content)

export async function getLLMResponse(prompt: string) {
  const resp = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'hf.co/gaianet/Bielik-1.5B-v3.0-Instruct-GGUF:Q4_K_M',
    messages: [{ role: 'user', content: prompt }],
  })
  return resp.choices[0].message.content
}
