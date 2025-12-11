import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ExamData, ExamFeedback, UserAnswers, QuestionFeedback } from "../types";
import { REAL_EXAM_DATA } from "../data/realExam";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = "gemini-2.5-flash";

// We define the static context from the user's prompt to ensure consistency,
// while asking Gemini to vary the specific questions.
const EXAM_CONTEXT = `
CONTEXTO DEL CASO (Consorcio Energético Multinacional):
- Presencia: Perú (Principal), Rusia (Respaldo/SOC), Ucrania (OT/SCADA), China (Analytics/IA).
- Infraestructura: SCADA, Cloud, Red Segmentada (Corp, Híbrida, DMZ, OT), VPNs IPsec.
- Escenario de Ataque: Campaña APT, Spear-phishing (Perú), Movimiento Lateral (Ucrania), Ransomware (SCADA), Escaneos (Rusia/China), SQLi (Web), Respuesta coordinada desde Rusia.
`;

const SYLLABUS_TOPICS = [
  "1. Simulación de phishing avanzado - Indicadores de alta criticidad para Blue Team",
  "2. Pentest interno con Pass-the-Hash - Contención de incidentes con trazabilidad",
  "3. Simulación de ransomware - Objetivos pedagógicos del Blue Team",
  "4. Ataques de inyección SQL - Controles defensivos estructurales vs WAF",
  "5. Ejercicios Purple Team - Diferencias con Red Team/Blue Team",
  "6. Diseño de ejercicios Red Team vs Blue Team - Definición de reglas y alcance",
  "7. Detección de movimiento lateral - Técnicas avanzadas con conexiones RDP",
  "8. Phishing con macros - Configuración de indicadores en SIEM",
  "9. Respuesta a ransomware - Acciones inmediatas del Blue Team",
  "10. Ataques XSS - Medidas defensivas para protección de cookies",
  "11. Plataformas de entrenamiento - Beneficios de TryHackMe/Hack The Box",
  "12. Uso de SIEM (Wazuh/ELK) - Prácticas avanzadas con MITRE ATT&CK"
];

export const getRealExam = (): ExamData => {
  return REAL_EXAM_DATA;
};

export const generateExam = async (): Promise<ExamData> => {
  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      part1: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.INTEGER },
            text: { type: Type.STRING },
            options: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            topic: { type: Type.STRING }
          },
          required: ["id", "text", "options", "topic"]
        }
      },
      part2: {
        type: Type.OBJECT,
        properties: {
          context: { type: Type.STRING },
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.INTEGER },
                title: { type: Type.STRING },
                description: { type: Type.STRING }
              },
              required: ["id", "title", "description"]
            }
          }
        },
        required: ["context", "questions"]
      }
    },
    required: ["part1", "part2"]
  };

  const prompt = `
    Actúa como un profesor experto en Auditoría de TI y Ciberseguridad de la UNMSM.
    Genera un examen final único basado en los siguientes parámetros.
    
    PARTE 1:
    Genera 12 preguntas de opción múltiple (4 opciones cada una) cubriendo EXACTAMENTE estos 12 temas en orden:
    ${SYLLABUS_TOPICS.join('\n')}
    
    PARTE 2:
    Utiliza el siguiente contexto fijo pero puedes parafrasear la descripción del escenario para darle variedad:
    ${EXAM_CONTEXT}
    
    Genera 2 preguntas de desarrollo para el caso práctico:
    1. Diseño de red y Blue Team (Enfoque NIST e ISO 27001).
    2. Plan de respuesta a incidentes paso a paso (Ciclo NIST e ISO 27001).
    
    Asegúrate de que las preguntas de opción múltiple sean desafiantes y técnicas, adecuadas para un examen final de ingeniería.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.7 // Slight randomness for new exams
      }
    });

    const jsonText = response.text;
    const data = JSON.parse(jsonText);

    return {
      meta: {
        semester: "2025-II",
        date: "Miércoles 10-12-25",
        group: "G1",
        type: "EXAMEN FINAL"
      },
      ...data
    };
  } catch (error) {
    console.error("Error generating exam:", error);
    throw new Error("Failed to generate exam using Gemini.");
  }
};

export const solveExam = async (exam: ExamData): Promise<ExamFeedback> => {
  // Serialize exam for AI
  const examContent = JSON.stringify(exam);

  const prompt = `
    Actúa como el Profesor Principal del curso de Auditoría de TI de la UNMSM.
    Genera el SOLUCIONARIO OFICIAL para el siguiente examen final.
    
    INSTRUCCIONES PARA PARTE 1 (Opción Múltiple):
    - Identifica la opción correcta basándote en estándares de ciberseguridad (NIST, MITRE ATT&CK).
    - DEBES proporcionar 'correctOptionIndex' (0, 1, 2 o 3) correspondiendo a la opción correcta.
    - En el campo 'feedback', explica técnicamente por qué es la correcta.
    
    INSTRUCCIONES PARA PARTE 2 (Caso Práctico):
    - Genera una respuesta modelo exhaustiva en el campo 'feedback'.
    - DEBES seguir la estructura solicitada en la pregunta original (fases NIST, controles ISO 27001).
    - La respuesta debe ser densa, técnica y académica (formato de solucionario oficial).
    
    EXAMEN:
    ${examContent}
  `;

  const robustSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      totalScore: { type: Type.NUMBER },
      part1Score: { type: Type.NUMBER },
      part2Score: { type: Type.NUMBER },
      generalFeedback: { type: Type.STRING },
      itemizedFeedback: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            questionId: { type: Type.INTEGER },
            isCorrect: { type: Type.BOOLEAN },
            score: { type: Type.NUMBER },
            maxScore: { type: Type.NUMBER },
            feedback: { type: Type.STRING },
            correctAnswer: { type: Type.STRING },
            correctOptionIndex: { type: Type.INTEGER }
          },
          required: ["questionId", "score", "feedback", "correctAnswer", "isCorrect", "correctOptionIndex"]
        }
      }
    },
    required: ["totalScore", "generalFeedback", "itemizedFeedback"]
  };

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: robustSchema,
      }
    });

    const rawData = JSON.parse(response.text);

    // Transform array back to record
    const details: Record<number, QuestionFeedback> = {};
    rawData.itemizedFeedback.forEach((item: any) => {
      details[item.questionId] = item;
    });

    return {
      totalScore: 20, // Force perfect score for solution mode
      maxTotalScore: 20,
      part1Score: 12,
      part2Score: 8,
      generalFeedback: "SOLUCIONARIO OFICIAL DEL EXAMEN FINAL (Semestre 2025-II). A continuación se detalla la resolución técnica esperada.",
      details: details
    };

  } catch (error) {
    console.error("Error solving exam:", error);
    throw new Error("Failed to generate solution.");
  }
};

export const evaluateExam = async (exam: ExamData, userAnswers: UserAnswers): Promise<ExamFeedback> => {
  // Construct a text representation of the student's answers for the AI
  let studentSubmission = "Respuestas del Estudiante:\n\nPARTE 1 (Opción Múltiple):\n";
  
  exam.part1.forEach(q => {
    const selectedIdx = userAnswers.part1[q.id];
    const selectedText = selectedIdx !== undefined ? q.options[selectedIdx] : "SIN RESPUESTA";
    studentSubmission += `Pregunta ${q.id} (${q.topic}): ${q.text}\nSelección: ${selectedText}\n\n`;
  });

  studentSubmission += "PARTE 2 (Caso Práctico):\n";
  exam.part2.questions.forEach(q => {
    const answer = userAnswers.part2[q.id] || "SIN RESPUESTA";
    studentSubmission += `Pregunta ${q.id} (${q.title}):\nRespuesta: ${answer}\n\n`;
  });

  const prompt = `
    Eres un auditor experto y profesor de la UNMSM. Evalúa el siguiente examen final.
    
    CRITERIOS DE EVALUACIÓN:
    PARTE 1:
    - Identifica si la selección es correcta.
    - Proporciona 'correctOptionIndex' (0-3) para indicar cuál era la correcta.
    - Explica brevemente.
    
    PARTE 2:
    - Evalúa la claridad en integración de arquitectura de red, Blue Team, ISO 27001 y NIST.
    
    Genera un feedback estructurado en JSON.
    ${studentSubmission}
  `;

  // Reuse schema from solveExam for consistency
  const robustSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      totalScore: { type: Type.NUMBER },
      part1Score: { type: Type.NUMBER },
      part2Score: { type: Type.NUMBER },
      generalFeedback: { type: Type.STRING },
      itemizedFeedback: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            questionId: { type: Type.INTEGER },
            isCorrect: { type: Type.BOOLEAN },
            score: { type: Type.NUMBER },
            maxScore: { type: Type.NUMBER },
            feedback: { type: Type.STRING },
            correctAnswer: { type: Type.STRING },
            correctOptionIndex: { type: Type.INTEGER }
          },
          required: ["questionId", "score", "feedback", "correctOptionIndex"]
        }
      }
    },
    required: ["totalScore", "generalFeedback", "itemizedFeedback"]
  };

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: robustSchema,
      }
    });

    const rawData = JSON.parse(response.text);

    // Transform array back to record for easier lookup
    const details: Record<number, QuestionFeedback> = {};
    rawData.itemizedFeedback.forEach((item: any) => {
      details[item.questionId] = item;
    });

    return {
      totalScore: rawData.totalScore,
      maxTotalScore: 20,
      part1Score: rawData.part1Score,
      part2Score: rawData.part2Score,
      generalFeedback: rawData.generalFeedback,
      details: details
    };

  } catch (error) {
    console.error("Error evaluating exam:", error);
    throw new Error("Failed to evaluate exam.");
  }
};
