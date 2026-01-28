
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisOutcome, CustomIndex } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeRegion(
  geometry: string, 
  months_back: number, 
  customIdx?: CustomIndex,
  weatherKey?: string
): Promise<AnalysisOutcome> {
  const systemInstruction = `ACT AS: A Senior Geospatial Intelligence & Agronomy AI.
MISSION: Analyze Area of Interest (AOI) data to provide high-fidelity geochemical and vegetative insights.
TONE & STYLE: Professional, clinical, and data-driven. Use technical terminology like "Spectral signatures," "Substrate pH," "Turgidity," "Geodesic area."`;

  const prompt = `Perform an exhaustive multi-spectral satellite analysis and localized environmental simulation for the following Area of Interest (AOI): ${geometry}. 
  
  Analytical Domains:
  1. BIOCHEMICAL INDICES: Calculate simulated NDVI, EVI, and SAVI (Scale 0-1.0).
  2. GEOCHEMICAL MATRIX: Simulate Soil pH (4.0-9.0) and NPK levels (Nitrogen, Phosphorus, Potassium) as percentage-based availability.
  3. ENVIRONMENTAL STRESS: Generate a proprietary Stress Score (0-100) based on heat/moisture correlation.
  4. GROWTH FORECASTING: Project vegetative density for the next 90 days.
  5. TEMPORAL CONTEXT: Consider a window of ${months_back} months of historical data.

  ${customIdx ? `ADDITIONAL TASK: Calculate custom index ${customIdx.name} using formula: ${customIdx.formula}.` : ""}
  ${weatherKey ? `INTEGRATION: The user has provided an OpenWeatherMap API Key [${weatherKey}]. Incorporate hypothetical localized meteorological trends (precipitations, humidity, solar radiation) for this coordinate set to refine the growth forecast and stress metrics.` : ""}

  Return strictly JSON format.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          dossier_metadata: {
            type: Type.OBJECT,
            properties: {
              region_status: { type: Type.STRING, enum: ['Optimal', 'Degraded', 'Warning'] },
              calculated_hectares: { type: Type.NUMBER },
              confidence_interval: { type: Type.STRING }
            },
            required: ['region_status', 'calculated_hectares', 'confidence_interval']
          },
          geochemical_analysis: {
            type: Type.OBJECT,
            properties: {
              ph_level: { type: Type.NUMBER },
              nitrogen: { type: Type.NUMBER },
              phosphorus: { type: Type.NUMBER },
              potassium: { type: Type.NUMBER },
              soil_moisture: { type: Type.STRING, description: 'Percentage string e.g. "45%"' }
            },
            required: ['ph_level', 'nitrogen', 'phosphorus', 'potassium', 'soil_moisture']
          },
          spectral_indices: {
            type: Type.OBJECT,
            properties: {
              ndvi: { type: Type.NUMBER },
              evi: { type: Type.NUMBER },
              savi: { type: Type.NUMBER }
            },
            required: ['ndvi', 'evi', 'savi']
          },
          stress_metrics: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER },
              primary_factor: { type: Type.STRING, enum: ['Thermal', 'Hydraulic', 'Nutrient'] }
            },
            required: ['score', 'primary_factor']
          },
          growth_forecast: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                month: { type: Type.STRING },
                projection: { type: Type.NUMBER }
              },
              required: ['month', 'projection']
            }
          },
          executive_summary: { type: Type.STRING }
        },
        required: [
          'dossier_metadata', 
          'geochemical_analysis', 
          'spectral_indices', 
          'stress_metrics', 
          'growth_forecast', 
          'executive_summary'
        ]
      }
    }
  });

  try {
    const data = JSON.parse(response.text.trim());
    return data;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Analysis engine synchronization error.");
  }
}
