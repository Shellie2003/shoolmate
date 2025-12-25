
// Gemini API client for academic assistance
import { GoogleGenAI } from "@google/genai";
import { COURSES, CALENDAR_EVENTS, ACTIVITY_FEED, MOCK_USER } from '../constants';

// Initialize with environment API key
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Retrieves a response from SchoolMate AI.
 * Using gemini-3-pro-preview for enhanced reasoning in complex academic subjects.
 */
export const getStudyBuddyResponse = async (userPrompt: string, history: {role: string, parts: {text: string}[]}[] = []) => {
  try {
    // Construct the context string from existing app data
    const context = `
CONTEXTE DE L'ÉLÈVE:
- Nom: ${MOCK_USER.name}
- École: ${MOCK_USER.school}
- Classe: ${MOCK_USER.grade}
- Moyenne générale: ${MOCK_USER.average}/20

EMPLOI DU TEMPS:
${COURSES.map(c => `- ${c.title} (${c.time}) avec ${c.teacher} en ${c.room}`).join('\n')}

ÉVÉNEMENTS À VENIR:
${CALENDAR_EVENTS.map(e => `- ${e.title}: ${e.time} à ${e.location} (${e.isUrgent ? 'URGENT' : 'Normal'})`).join('\n')}

ACTIVITÉ RÉCENTE ET NOTES:
${ACTIVITY_FEED.map(a => `- [${a.type.toUpperCase()}] ${a.title}: ${a.subtitle || ''} ${a.content || ''} ${a.value ? '(Note: ' + a.value + '/20)' : ''}`).join('\n')}
    `;

    // Generate content using the context in system instructions
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: userPrompt }] }
      ],
      config: {
        systemInstruction: `Tu es 'SchoolMate AI', un tuteur scolaire intelligent intégré à l'application de l'élève. 
Tu connais TOUT sur sa scolarité grâce au contexte suivant :
${context}

Tes règles :
1. Aide l'élève à s'organiser en te basant sur son emploi du temps et ses devoirs.
2. Commente ses notes si besoin de manière encourageante.
3. Réponds aux questions sur ses cours ou ses professeurs cités.
4. Sois concis, utilise des emojis et garde un ton amical. 
5. Ne parle que de ce qui est dans le contexte ou de connaissances académiques générales.`,
        temperature: 0.7,
      },
    });

    // Access the generated text directly from the response object
    return response.text || "Désolé, je n'ai pas pu générer de réponse.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Désolé, j'ai rencontré un petit problème technique. Peux-tu reformuler ta question ?";
  }
};
