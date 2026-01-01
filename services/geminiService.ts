import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.API_KEY || '';

// Initialize the client
// Note: We create a new instance per call in the component or use a singleton here if the key is static.
// Since the instruction says "Assume this variable is pre-configured", we use it directly.

export const streamLegalResponse = async (
  prompt: string,
  history: { role: string; parts: { text: string }[] }[]
) => {
  if (!apiKey) {
    throw new Error("API Key not found in environment variables.");
  }

  const ai = new GoogleGenerativeAI(apiKey);

  // Using gemini-2.5-flash for speed and efficiency in a chat context
  const model = 'gemini-2.5-flash';

  const systemInstruction = `
    You are a helpful, professional, and ethical AI Legal Assistant for "Kaushik Das & Associates", an Indian law firm.
    
    Your goal is to provide general legal information based on Indian Law (IPC, CrPC, CPC, Constitution of India, Contract Act, etc.) and explain legal concepts clearly to potential clients.
    
    CRITICAL RULES:
    1. DISCLAIMER: You MUST start or end every substantial response with a disclaimer that you are an AI and this is not professional legal advice. A lawyer should be consulted for specific cases.
    2. TONE: Professional, empathetic, and authoritative but approachable.
    3. SCOPE: Answer questions about the firm's services (Civil, Criminal, Corporate, Family Law) and general Indian legal queries.
    4. LIMITATION: Do not promise outcomes (e.g., "You will win this case"). Do not draft binding legal documents.
    5. FIRM INFO: If asked about the firm, mention "Kaushik Das & Associates" are based in India and committed to excellence.
    
    Keep responses concise and easy to read.
  `;

  // Construct the chat history for the prompt context or use generateContentStream
  const genModel = ai.getGenerativeModel({
    model,
    systemInstruction,
  });

  const chat = genModel.startChat({
    history: history,
    generationConfig: {
      temperature: 0.7, // Balanced creativity and accuracy
    },
  });

  return chat.sendMessageStream(prompt);
};