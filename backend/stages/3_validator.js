function validateAndRepair(schema) {
    const logs = [];
    
    // Cross-layer consistency check: UI must map to API
    const apiEndpoints = schema.api.map(e => e.path);
    
    schema.ui.pages.forEach(page => {
        page.components.forEach(comp => {
            if (comp.actionApi && !apiEndpoints.includes(comp.actionApi)) {
                logs.push(`REPAIR: Adding missing API endpoint ${comp.actionApi} required by UI component ${comp.name}`);
                // Automatic repair: Inject the missing field
                schema.api.push({ path: comp.actionApi, method: "POST", required: true });
            }
        });
    });

    return { repairedSchema: schema, logs };
}

module.exports = { validateAndRepair };