const OpenAI = require('openai');
const openai = new OpenAI();

async function extractIntent(prompt) {
    const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ 
            role: "system", 
            content: "Parse user intent into a list of required features and entities. Output JSON only." 
        }, { role: "user", content: prompt }],
        response_format: { type: "json_object" }
    });
    return JSON.parse(response.choices[0].message.content);
}

module.exports = { extractIntent };