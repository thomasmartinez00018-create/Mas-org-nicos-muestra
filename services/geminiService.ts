
import { GoogleGenAI } from "@google/genai";
import { CartItem } from "../types";

const apiKey = process.env.API_KEY;

export const getRecipeSuggestion = async (cartItems: CartItem[]) => {
  if (!apiKey) {
    return "La función de recetas requiere una API_KEY configurada.";
  }
  
  if (cartItems.length === 0) return "Agrega productos a tu carrito para recibir sugerencias de recetas.";

  const ai = new GoogleGenAI({ apiKey });
  const productsList = cartItems.map(item => item.product.name).join(", ");
  const prompt = `Tengo estos ingredientes orgánicos en mi carrito: ${productsList}. 
  Sugiereme una receta corta, saludable y creativa que pueda hacer con ellos. 
  Responde en un tono amigable, moderno y profesional. 
  Usa formato markdown sencillo. Máximo 150 palabras.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });
    return response.text || "No pude generar una receta en este momento, ¡pero tus ingredientes se ven geniales!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "¡Ups! Nuestro chef virtual está descansando. Intenta de nuevo más tarde.";
  }
};
