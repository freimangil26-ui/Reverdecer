
import { GoogleGenAI, Type } from "@google/genai";
import { ImpactData, AIAdvice, Project, ActiveInvestment } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getInvestmentStrategy = async (data: ImpactData, projects: Project[]): Promise<AIAdvice> => {
  const prompt = `Act as a Green Investment Expert. 
  User Balance: ${data.rvcBalance} RVC. 
  Available Projects: ${projects.map(p => `${p.name} (${p.category}, ROI: ${p.roi})`).join(', ')}.
  Suggest a diversification strategy to maximize impact and returns. 
  Provide the response in JSON format.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            strategy: { type: Type.STRING },
            expectedRoi: { type: Type.STRING }
          },
          required: ["title", "strategy", "expectedRoi"]
        }
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (error) {
    return {
      title: "Estrategia de Diversificación",
      strategy: "Recomendamos asignar un 30% a Energía Solar y un 70% a Agroinversión.",
      expectedRoi: "12.5% Anual"
    };
  }
};

export const getPortfolioInsights = async (investments: ActiveInvestment[]): Promise<string> => {
  if (investments.length === 0) return "Comienza a invertir para recibir análisis de IA.";
  
  const prompt = `Analiza este portafolio de impacto ambiental: ${JSON.stringify(investments)}. 
  Dame un consejo corto (máximo 150 caracteres) sobre su impacto y cómo optimizarlo.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { thinkingConfig: { thinkingBudget: 0 } }
    });
    return response.text || "Tu portafolio está creciendo saludablemente.";
  } catch (error) {
    return "Optimiza tu impacto diversificando en proyectos solares.";
  }
};
