require('dotenv').config();
const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// The Core Logic (Orchestrator + Validator)
app.post('/api/generate', async (req, res) => {
    const { prompt } = req.body;

    try {
        // Stage 1: Intent & Schema
        const completion = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                { role: "system", content: "You are an AI App Compiler. Convert user requests into a JSON schema with 'app_name', 'database', 'api', and 'ui' (pages and components)." },
                { role: "user", content: prompt }
            ],
            response_format: { type: "json_object" }
        });

        let schema = JSON.parse(completion.choices[0].message.content);
        const logs = [];

        // Stage 2: The Repair Engine (Validation)
        if (schema.ui && schema.ui.pages) {
            schema.ui.pages.forEach(page => {
                page.components.forEach(comp => {
                    if (comp.actionApi && (!schema.api || !schema.api.find(a => a.path === comp.actionApi))) {
                        logs.push(`Repairing: Added missing API endpoint ${comp.actionApi}`);
                        if(!schema.api) schema.api = [];
                        schema.api.push({ path: comp.actionApi, method: "POST" });
                    }
                });
            });
        }

        res.json({ schema, validationLogs: logs });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to compile" });
    }
});

app.listen(5000, () => console.log('🚀 Compiler Server running on http://localhost:5000'));