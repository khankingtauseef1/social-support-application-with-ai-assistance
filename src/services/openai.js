const OPENAI_API_URL = "https://api.openai.com/v1/chat/completions";

export const AI_PROMPTS = {
  financialSituation: `Help me describe my current financial situation for a social support application. 
    I need assistance explaining my financial hardship clearly and professionally. 
    Write in first person, be empathetic, and keep it concise (2-3 sentences).`,

  employmentCircumstances: `Help me describe my employment circumstances for a social support application. 
    Explain why I need assistance with employment in a clear and professional manner. 
    Write in first person, be empathetic, and keep it concise (2-3 sentences).`,

  reasonForApplying: `Help me explain why I am applying for social support. 
    Make it clear, empathetic, and professional. 
    Write in first person and keep it concise (2-3 sentences).`,
};

export const generateAISuggestion = async (fieldName, apiKey) => {
  if (!apiKey) {
    throw new Error(
      "OpenAI API key is not configured. Please add it to your .env file."
    );
  }

  const prompt = AI_PROMPTS[fieldName];

  if (!prompt) {
    throw new Error("Invalid field name for AI suggestion");
  }

  try {
    const response = await fetch(OPENAI_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.REACT_APP_OPENAI_MODEL || "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: `You are a helpful assistant that helps people write clear and professional 
              descriptions for social support applications. Keep responses concise (2-3 sentences) 
              and empathetic. Write in first person.`,
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        max_tokens: 150,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        errorData.error?.message || "Failed to generate AI suggestion"
      );
    }

    const data = await response.json();
    return data.choices[0].message.content.trim();
  } catch (error) {
    console.error("OpenAI API Error:", error);
    throw error;
  }
};
