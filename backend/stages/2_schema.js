const OpenAI = require('openai');
const openai = new OpenAI();

async function generateSchema(intent) {
    const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ 
            role: "system", 
            content: "Generate a strictly typed schema containing 'database', 'api', and 'ui' definitions based on the provided intent. Ensure cross-layer consistency." 
        }, { role: "user", content: JSON.stringify(intent) }],
        response_format: { type: "json_object" }
    });
    return JSON.parse(response.choices[0].message.content);
}

module.exports = { generateSchema };