import { GoogleGenAI } from "@google/genai";
import { IChatMessage } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateBriefing = async (commoditiesList: string): Promise<string> => {
  try {
    const model = 'gemini-3-flash-preview';
    const response = await ai.models.generateContent({
      model,
      contents: `You are a specialized commodity broker analyst for Zainab U. Dalhatu, focusing on the Nigerian market. 
      Analyze the potential market movers for today for these Nigerian commodities: ${commoditiesList}.
      Consider factors like:
      - Fuel prices and transport logistics in Nigeria (e.g. from North to South).
      - CBN policies and Naira exchange rates.
      - Weather in key producing states (Kano, Kaduna, Benue, Taraba).
      - Insecurity in farming regions.
      
      Provide a concise, professional 3-bullet point executive summary suitable for a morning briefing.`,
      config: {
        systemInstruction: "You are a helpful, professional Nigerian market analyst. Keep it brief and actionable.",
      }
    });
    return response.text || "Market data unavailable for briefing.";
  } catch (error) {
    console.error("Gemini Briefing Error:", error);
    return "Unable to generate daily briefing at this time.";
  }
};

export const streamMarketAnalysis = async (
  query: string, 
  onChunk: (text: string) => void,
  onComplete: (sources?: {title: string, uri: string}[]) => void
) => {
  try {
    // Use search grounding for real-time market info
    const model = 'gemini-3-flash-preview';
    
    // Using search tool to get real up-to-date info
    const responseStream = await ai.models.generateContentStream({
      model,
      contents: query,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: `You are a specialized assistant for a Nigerian commodity broker named Zainab. 
        Your goal is to provide accurate, up-to-date market intelligence on grains (Maize, Sorghum, Soybeans, Rice, etc.) and export crops (Cocoa, Sesame, Cashew).
        
        Contextualize your answers for the Nigerian Stock Exchange and physical markets (like Dawanau, AFEX, LCFE).
        Consider factors like Naira fluctuation, transport costs, and regional harvest news.
        
        When asked about prices or news, use the Google Search tool to find the latest information.
        Always maintain a professional, confident tone.
        If drafting emails, use a polite and formal structure.`
      }
    });

    let fullText = "";
    let sources: {title: string, uri: string}[] = [];

    for await (const chunk of responseStream) {
       const text = chunk.text;
       if (text) {
         fullText += text;
         onChunk(fullText);
       }
       
       // Check for grounding metadata in the final chunks usually
       if (chunk.candidates?.[0]?.groundingMetadata?.groundingChunks) {
         const chunks = chunk.candidates[0].groundingMetadata.groundingChunks;
         chunks.forEach((c: any) => {
            if (c.web?.uri && c.web?.title) {
                sources.push({ title: c.web.title, uri: c.web.uri });
            }
         });
       }
    }
    
    // Deduplicate sources
    const uniqueSources = sources.filter((v,i,a)=>a.findIndex(v2=>(v2.uri===v.uri))===i);
    onComplete(uniqueSources);

  } catch (error) {
    console.error("Gemini Streaming Error:", error);
    onChunk("I apologize, but I encountered an error accessing the market data. Please try again.");
    onComplete([]);
  }
};