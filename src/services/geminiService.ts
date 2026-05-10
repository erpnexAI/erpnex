import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const geminiService = {
  async getPredictiveAnalytics(data: any, module: string) {
    const prompt = `As an AI ERP expert, analyze the following ${module} data and provide strategic insights, forecasts, and recommendations in JSON format.
    Data: ${JSON.stringify(data)}
    
    Return the response as a JSON object with:
    - summary: string
    - forecasts: array of { period: string, value: number, confidence: number }
    - recommendations: array of string
    - riskLevel: 'low' | 'medium' | 'high'`;

    return this.generateJSON(prompt);
  },

  async askCopilot(query: string, context: any) {
    const prompt = `You are NEXUS AI, the autonomous core of an Enterprise ERP/SCM system.
    Current Context: ${JSON.stringify(context)}
    User Query: "${query}"

    Strategy:
    1. If the query is about stock, use "Inventory Intelligence" logic.
    2. If about production, use "MRP Logic".
    3. If about suppliers, use "Strategic Sourcing" metrics.

    Return JSON:
    - response: string (professional, strategic markdown)
    - actions: array of { label: string, targetModule: string, priority: 'low' | 'high' }
    - alertLevel: 'info' | 'warning' | 'critical'
    - insights: array of { metric: string, value: string, trend: 'up' | 'down' }`;

    return this.generateJSON(prompt);
  },

  async runDemandSimulation(skuId: string, scenario: string) {
    const prompt = `Simulate Supply Chain Scenario for SKU: ${skuId}
    Scenario: ${scenario}
    
    Predict the impact on:
    - Stock-out probability
    - Cash-flow lockup
    - Lead time deviation
    
    Return JSON with numerical risks and mitigation steps.`;
    return this.generateJSON(prompt);
  },

  async generateJSON(prompt: string) {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    try {
      return JSON.parse(response.text || "{}");
    } catch (e) {
      return { response: "Unable to process intelligent request at this time." };
    }
  }
};
