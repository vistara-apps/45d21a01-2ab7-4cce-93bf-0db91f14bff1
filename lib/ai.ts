import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function interpretDream(dreamText: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: `You are a compassionate dream interpreter with expertise in psychology and symbolism. 
          Provide thoughtful, insightful interpretations of dreams that help users understand potential meanings 
          and connections to their waking life. Be encouraging and focus on personal growth insights. 
          Keep responses concise but meaningful (2-3 paragraphs max).`
        },
        {
          role: 'user',
          content: `Please interpret this dream: ${dreamText}`
        }
      ],
      max_tokens: 300,
      temperature: 0.7,
    });

    return response.choices[0]?.message?.content || 'Unable to interpret dream at this time.';
  } catch (error) {
    console.error('Dream interpretation error:', error);
    return 'Unable to interpret dream at this time. Please try again later.';
  }
}

export async function identifyDreamThemes(dreamText: string): Promise<string[]> {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'Extract 3-5 key themes or symbols from this dream. Return only a comma-separated list of single words or short phrases.'
        },
        {
          role: 'user',
          content: dreamText
        }
      ],
      max_tokens: 50,
      temperature: 0.3,
    });

    const themes = response.choices[0]?.message?.content?.split(',').map(t => t.trim()) || [];
    return themes.slice(0, 5);
  } catch (error) {
    console.error('Theme identification error:', error);
    return [];
  }
}
