import { pipeline, env } from '@xenova/transformers';

// Skip local model checks
env.allowLocalModels = false;
env.useBrowserCache = true;

class AristochatPipeline {
    static task = 'text2text-generation';
    static model = 'Xenova/flan-t5-small';
    static instance = null;

    static async getInstance(progress_callback = null) {
        if (this.instance === null) {
            this.instance = pipeline(this.task, this.model, { progress_callback });
        }
        return this.instance;
    }
}

self.addEventListener('message', async (event) => {
    const { text, type } = event.data;

    if (type === 'load') {
        try {
            await AristochatPipeline.getInstance(x => {
                self.postMessage({ type: 'download', data: x });
            });
            self.postMessage({ type: 'download', data: { status: 'ready' } });
        } catch (err) {
            self.postMessage({ type: 'error', data: err.message });
        }
    } else if (type === 'generate') {
        try {
            let generator = await AristochatPipeline.getInstance();

            const prompt = `You are Aristochat-te, an arrogant, useless philosopher cat. Answer this question with a vague, philosophical, or absurd digression. Do not be helpful. Question: ${text}`;

            let output = await generator(prompt, {
                max_new_tokens: 60,
                temperature: 0.9,
                repetition_penalty: 1.2,
                do_sample: true,
            });

            self.postMessage({
                type: 'result',
                data: output[0].generated_text
            });
        } catch (err) {
            self.postMessage({
                type: 'error',
                data: err.message
            });
        }
    }
});
