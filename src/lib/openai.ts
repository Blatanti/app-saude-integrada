import OpenAI from 'openai';

// Inicializa o cliente OpenAI com a API key
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default openai;
