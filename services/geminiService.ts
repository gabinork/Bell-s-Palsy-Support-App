
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, SymptomLog } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getDailyEncouragement = async (profile: UserProfile, logs: SymptomLog[]) => {
  try {
    const daysSinceDiagnosis = Math.floor((new Date().getTime() - new Date(profile.diagnosisDate).getTime()) / (1000 * 3600 * 24));
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a supportive, calm recovery companion for a Bell's palsy patient named ${profile.name}. 
      They were diagnosed ${daysSinceDiagnosis} days ago. Their affected side is the ${profile.affectedSide}.
      Provide a short (2-3 sentence) daily encouragement message that is hopeful, realistic, and empathetic. 
      Mention that recovery takes time and every small effort counts.`,
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error getting AI encouragement:", error);
    return "Keep going! Every small step you take today is a victory in your recovery journey. You've got this.";
  }
};

export const analyzeFaceImage = async (base64Image: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
          { text: "This is a private progress photo for a Bell's palsy recovery app. Analyze the facial symmetry (smile, eye closure, brow position) and provide a constructive, supportive summary of current movement levels. Do not provide medical diagnosis, just observation of symmetry and progress. Keep it brief and encouraging." }
        ]
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error analyzing image:", error);
    return "Analysis unavailable at the moment, but your effort to track progress is what matters most!";
  }
};

export const getRecoveryAdvice = async (question: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `A Bell's palsy patient is asking: "${question}". 
      Answer in a calm, informative, and supportive tone. 
      Always remind them to consult their doctor for personalized medical advice. 
      Keep the explanation simple and non-clinical.`,
    });
    return response.text;
  } catch (error) {
    console.error("Error getting advice:", error);
    return "I'm here to help, but I'm having trouble connecting right now. Please remember to discuss specific concerns with your healthcare provider.";
  }
};
