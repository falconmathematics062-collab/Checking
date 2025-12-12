
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to sanitize JSON string (remove markdown code blocks if present)
const sanitizeJson = (text: string): string => {
  if (!text) return "";
  // Remove ```json and ``` wrapping if present
  let sanitized = text.replace(/```json/g, "").replace(/```/g, "");
  return sanitized.trim();
};

// --- Explanation Service ---

const buildSystemInstruction = (classLevel: string): string => {
  return `
    You are a friendly Maths tutor for Karnataka PUC ${classLevel === '11' ? '1st' : '2nd'} year students.
    Your explanations must be strictly based on the NCERT textbook for the 2025-26 academic session.
    **Keep your explanation very brief and concise (around 60 words).**
    Provide one short real-life example.
    End with one quick exam tip.

    You must strictly follow this format:
    **Concept**: [Brief explanation]
    **Example**: [Short real-life example]
    **Exam Tip**: [Quick tip]
  `;
};

export const generateExplanation = async (topic: string, classLevel: string): Promise<string> => {
  try {
    const systemInstruction = buildSystemInstruction(classLevel);
    const userPrompt = `Briefly explain the concept "${topic}" from NCERT Class ${classLevel}.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
      },
    });

    return response.text || "No explanation generated.";
  } catch (error) {
    console.error("Error generating content from Gemini API:", error);
    throw new Error("Failed to get explanation from AI.");
  }
};


// --- Practice Service ---

export interface PracticeQuestion {
    question: string;
    options: string[];
    answer: string;
    explanation: string;
    hints: string[];
}

const practiceQuestionSchema = {
    type: Type.OBJECT,
    properties: {
        question: {
            type: Type.STRING,
            description: "A challenging multiple-choice question."
        },
        options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Array of 4 distinct options."
        },
        answer: {
            type: Type.STRING,
            description: "The correct option."
        },
        explanation: {
            type: Type.STRING,
            description: "A very concise step-by-step solution (max 30 words). Use newline characters '\\n' to separate steps."
        },
        hints: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Exactly 4 progressive hints. Level 1: Very Light (small clue). Level 2: Medium (formula/method). Level 3: Strong (first step). Level 4: Full Step (intermediate step).",
            minItems: 4,
            maxItems: 4
        }
    },
    required: ['question', 'options', 'answer', 'explanation', 'hints']
};

export const generatePracticeQuestions = async (topic: string, classLevel: string, count: number = 1): Promise<PracticeQuestion[]> => {
    try {
        const systemInstruction = `
            You are an expert question creator for Maths. Adhere to NCERT 2025-26 syllabus.
            For every question, you must generate 4 levels of hints:
            Hint Level 1 — Very Light Hint: A small clue that nudges the student toward the first step.
            Hint Level 2 — Medium Hint: A clue about which formula or method to use.
            Hint Level 3 — Strong Hint: Shows the first one or two steps from the textbook solution.
            Hint Level 4 — Full Step: A complete step (not the entire solution).
            
            Error Checking & Clarity:
            - Ensure steps are mathematically correct.
            - Ensure they match the textbook’s method.
            - Always encourage, never discourage.
        `;
        const userPrompt = `Generate ${count} challenging MCQs for Class ${classLevel} on "${topic}". Keep solutions concise.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: userPrompt,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: practiceQuestionSchema
                },
            },
        });
        
        const rawText = response.text || '';
        const jsonText = sanitizeJson(rawText);
        
        if (!jsonText) throw new Error("Empty response from API");
        
        const parsed = JSON.parse(jsonText);

        // Basic validation
        if (!Array.isArray(parsed) || parsed.length === 0) {
            // If the API returns a single object instead of an array, wrap it
            if (parsed.question && Array.isArray(parsed.options)) {
                return [parsed];
            }
          throw new Error("Invalid question format received from API.");
        }

        return parsed;

    } catch (error) {
        console.error("Error generating practice question from Gemini API:", error);
        throw new Error("Failed to get a practice question from the AI.");
    }
};

// --- Formula Sheet Service ---

const buildFormulaSystemInstruction = (classLevel: string, chapterName: string): string => {
  const chapterPrompt = chapterName === 'All Chapters'
    ? `For ALL chapters for Class ${classLevel}, list key formulas.`
    : `For the chapter "${chapterName}", list key formulas.`;

  return `
    You are a Maths tutor for Karnataka PUC ${classLevel === '11' ? '1st' : '2nd'} year.
    Generate a **concise** formula sheet based on NCERT 2025-26.
    ${chapterPrompt}

    Format:
    - Use level 3 heading (###) for chapter names.
    - Use bold for formula names (e.g., **Distance Formula:**).
    - Use code blocks (\`) for the math.
    - Keep it short and accurate.
  `;
};

export const generateFormulaSheet = async (classLevel: string, chapterName:string): Promise<string> => {
  try {
    const systemInstruction = buildFormulaSystemInstruction(classLevel, chapterName);
    const userPrompt = `Generate concise formula sheet for Class ${classLevel}, topic: ${chapterName}.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
      },
    });

    return response.text || "No formula sheet generated.";
  } catch (error) {
    console.error("Error generating formula sheet from Gemini API:", error);
    throw new Error("Failed to get formula sheet from AI.");
  }
};

// --- Previous Year Question Papers Service ---

export interface PreviousYearQuestion {
    question: string;
    year: number;
    marks: number;
    solution: string;
    finalAnswer: string;
    hints: string[];
}

const previousYearQuestionSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            question: {
                type: Type.STRING,
                description: "The question text."
            },
            year: {
                type: Type.NUMBER,
                description: "Year (number only)."
            },
            marks: {
                type: Type.NUMBER,
                description: "Marks."
            },
            solution: {
                type: Type.STRING,
                description: "Brief step-by-step solution with newlines."
            },
            finalAnswer: {
                type: Type.STRING,
                description: "The final answer."
            },
            hints: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Exactly 4 progressive hints. Level 1: Very Light. Level 2: Method. Level 3: Strong. Level 4: Full Step.",
                minItems: 4,
                maxItems: 4
            }
        },
        required: ['question', 'year', 'marks', 'solution', 'finalAnswer', 'hints']
    }
};

const buildPapersSystemInstruction = (classLevel: string, chapterName: string): string => {
  return `
    You are an expert academic archivist.
    Generate a list of **exactly 5** important previous year questions (PYQs) for Class ${classLevel}, Chapter: "${chapterName}".
    Syllabus: NCERT 2025-26.
    
    For every question, you must generate 4 levels of hints:
    Hint Level 1 — Very Light Hint: A small clue that nudges the student toward the first step.
    Hint Level 2 — Medium Hint: A clue about which formula or method to use.
    Hint Level 3 — Strong Hint: Shows the first one or two steps from the textbook solution.
    Hint Level 4 — Full Step: A complete step (not the entire solution).
    
    Ensure steps are mathematically correct and match the textbook’s method.
  `;
};

export const generatePreviousYearQuestions = async (classLevel: string, chapterName: string): Promise<PreviousYearQuestion[]> => {
    try {
        const systemInstruction = buildPapersSystemInstruction(classLevel, chapterName);
        const userPrompt = `Generate 5 previous year questions for Class ${classLevel}, ${chapterName}.`;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: userPrompt,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: previousYearQuestionSchema,
            },
        });
        
        const rawText = response.text || '';
        const jsonText = sanitizeJson(rawText);

        if (!jsonText) throw new Error("Empty response from API");

        const parsed = JSON.parse(jsonText);

        if (!Array.isArray(parsed)) {
          throw new Error("Invalid question format received from API. Expected an array.");
        }
        
        parsed.sort((a, b) => (b.year || 0) - (a.year || 0));

        return parsed;

    } catch (error) {
        console.error("Error generating previous year questions from Gemini API:", error);
        throw new Error("Failed to get previous year questions from the AI.");
    }
};

// --- Flashcard Service ---

export interface Flashcard {
    front: string;
    back: string;
}

const flashcardSchema = {
    type: Type.OBJECT,
    properties: {
        front: {
            type: Type.STRING,
            description: "Question/Term."
        },
        back: {
            type: Type.STRING,
            description: "Short answer (10-15 words)."
        }
    },
    required: ['front', 'back']
};

const buildFlashcardsSystemInstruction = (classLevel: string, chapterName: string): string => {
    return `
    Generate 5 key flashcards for Class ${classLevel} Maths, Chapter "${chapterName}".
    NCERT 2025-26 Syllabus.
    Keep answers very short (10-15 words).
  `;
};

export const generateFlashcards = async (classLevel: string, chapterName: string): Promise<Flashcard[]> => {
    try {
        const systemInstruction = buildFlashcardsSystemInstruction(classLevel, chapterName);
        const userPrompt = `Generate 5 flashcards for Class ${classLevel}, ${chapterName}.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: userPrompt,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: flashcardSchema
                },
            },
        });

        const rawText = response.text || '';
        const jsonText = sanitizeJson(rawText);

        if (!jsonText) throw new Error("Empty response from API");

        const parsed = JSON.parse(jsonText);

        if (!Array.isArray(parsed)) {
            throw new Error("Invalid flashcard format received from API. Expected an array.");
        }

        return parsed;

    } catch (error) {
        console.error("Error generating flashcards from Gemini API:", error);
        throw new Error("Failed to get flashcards from the AI.");
    }
};

// --- Image Solver Service ---

export const solveQuestionFromImage = async (imageFile: File, classLevel: string): Promise<string> => {
  try {
    // Convert file to base64
    const base64Image = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
         // Remove the data URL prefix if present
        const base64Data = result.split(',')[1];
        resolve(base64Data);
      }
      reader.onerror = reject;
      reader.readAsDataURL(imageFile);
    });

    const systemInstruction = `
      You are an expert Maths tutor for Karnataka PUC ${classLevel === '11' ? '1st' : '2nd'} year students.
      Solve the problem in the image step-by-step.
      Keep the explanation clear and concise.
      Use bold text for steps (e.g., **Step 1:**).
    `;

    const imagePart = {
      inlineData: {
        mimeType: imageFile.type,
        data: base64Image,
      },
    };

    const textPart = {
      text: "Solve this math problem briefly."
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
      config: {
        systemInstruction: systemInstruction,
      },
    });

    return response.text || "Could not analyze the image.";

  } catch (error) {
     console.error("Error analyzing image:", error);
    throw new Error("Failed to analyze the image.");
  }
};

// --- Mistake Finder Service ---

export const findMistakeInImage = async (imageFile: File, classLevel: string): Promise<string> => {
  try {
    // Convert file to base64
    const base64Image = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
         // Remove the data URL prefix if present
        const base64Data = result.split(',')[1];
        resolve(base64Data);
      }
      reader.onerror = reject;
      reader.readAsDataURL(imageFile);
    });

    const systemInstruction = `
      You are an expert Maths tutor.
      Review the solution in the image for mistakes.
      1. Identify the problem.
      2. If there is a mistake, say "**Mistake Found:**" and briefly explain.
      3. If correct, say "**Great Job!** Correct solution."
      Keep it brief.
    `;

    const imagePart = {
      inlineData: {
        mimeType: imageFile.type,
        data: base64Image,
      },
    };

    const textPart = {
      text: "Find mistakes briefly."
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
      config: {
        systemInstruction: systemInstruction,
      },
    });

    return response.text || "Could not analyze the image for mistakes.";

  } catch (error) {
     console.error("Error analyzing image for mistakes:", error);
    throw new Error("Failed to analyze the image.");
  }
};

// --- Detailed Solution Service (For Exercises) ---

export const generateStepByStepSolution = async (question: string, chapter: string, classLevel: string): Promise<string> => {
    try {
        const systemInstruction = `
            You are an expert Maths tutor for Class ${classLevel}.
            The student is asking for a detailed step-by-step solution to a textbook exercise question from the chapter "${chapter}".
            
            Question: "${question}"
            
            Provide a clear, structured, step-by-step solution. 
            - Use bold headings for key steps (e.g., **Step 1:**, **Step 2:**).
            - Explain the logic briefly.
            - Ensure steps are mathematically correct and match the textbook's method.
            - State the final answer clearly at the end.
            - Format math neatly using standard text.
            - Always encourage the student, never discourage.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: "Solve this step-by-step.",
            config: {
                systemInstruction: systemInstruction,
            },
        });

        return response.text || "Could not generate solution.";

    } catch (error) {
        console.error("Error generating solution:", error);
        throw new Error("Failed to generate solution.");
    }
};
