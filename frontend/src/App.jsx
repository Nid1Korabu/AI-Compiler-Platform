import { useState } from 'react';
import axios from 'axios';
import Runtime from './Runtime';

function App() {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCompile = async () => {
    if (!prompt) return alert("Please enter a prompt first!");
    setLoading(true);
    try {
      // This sends the prompt to your Node.js server
      const response = await axios.post('http://localhost:5000/api/generate', { prompt });
      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Backend not reachable. Ensure 'node server.js' is running in your backend terminal!");
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', padding: '20px', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <header style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', color: '#1a1a1a' }}>AI Platform Engineer | Compiler</h1>
        <p style={{ color: '#666' }}>Natural Language → Validated Schema → Executable Runtime</p>
      </header>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '30px' }}>
        <input 
          style={{ flex: 1, padding: '12px 16px', borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '1rem' }}
          value={prompt} 
          onChange={(e) => setPrompt(e.target.value)} 
          placeholder="e.g., Build a CRM with a dashboard, contact list, and lead tracking"
        />
        <button 
          onClick={handleCompile}
          disabled={loading}
          style={{ backgroundColor: '#000', color: '#fff', padding: '0 24px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', border: 'none' }}
        >
          {loading ? 'Compiling...' : 'Run Pipeline'}
        </button>
      </div>

      {result && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          {/* Left Column: The "Repair Engine" Output */}
          <section>
            <h3 style={{ fontSize: '0.875rem', fontWeight: 'bold', color: '#9a3412', textTransform: 'uppercase', marginBottom: '10px' }}>
              Validation & Repair Engine Logs
            </h3>
            <div style={{ backgroundColor: '#fff7ed', border: '1px solid #fed7aa', padding: '15px', borderRadius: '8px', fontSize: '0.875rem' }}>
              {result.validationLogs.length > 0 ? (
                <ul style={{ margin: 0, paddingLeft: '20px', color: '#7c2d12' }}>
                  {result.validationLogs.map((log, i) => <li key={i}>{log}</li>)}
                </ul>
              ) : (
                <p style={{ margin: 0, color: '#15803d' }}>✓ No inconsistencies detected. Schema is deterministic.</p>
              )}
            </div>
          </section>

          {/* Right Column: The "Execution Awareness" Runtime */}
          <section>
            <h3 style={{ fontSize: '0.875rem', fontWeight: 'bold', color: '#1e40af', textTransform: 'uppercase', marginBottom: '10px' }}>
              Live Runtime Preview
            </h3>
            <Runtime schema={result.schema} />
          </section>
        </div>
      )}
    </div>
  );
}

export default App;