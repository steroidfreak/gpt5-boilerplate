import 'dotenv/config';
import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY, // loaded from .env
});

async function main() {
    const response = await client.responses.create({
        model: "gpt-5",
        input: "Write a short bedtime story about a unicorn.",
    });

    // Convenient helpers provided by the SDK:
    console.log(response.output_text);
}

main().catch((err) => {
    console.error("Error:", err?.response?.data ?? err);
    process.exit(1);
});
