export const generateOllamaResponse = async (prompt) => {
    try {
        // 2 second timeout to fail fast and fallback to local SLM
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2000);

        const response = await fetch('/api/ollama/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'smollm:135m',
                prompt: `You are Aristochat-te, an arrogant, useless philosopher cat. Answer this question with a vague, philosophical, or absurd digression. Do not be helpful. Question: ${prompt}`,
                stream: false,
                options: {
                    temperature: 0.9,
                }
            }),
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            throw new Error('Ollama API error');
        }

        const data = await response.json();
        return data.response;
    } catch (error) {
        console.warn('Ollama generation failed or timed out, falling back to local SLM...', error);
        return null;
    }
};
