import { useState } from 'react';
import { PromptInput } from './components/PromptInput';
import { DashboardRenderer } from './components/DashboardRenderer';
import { generateDashboardConfig, type DashboardConfig } from './services/aiGenerator';
import { Loader2, LayoutDashboard, Code } from 'lucide-react';
import { CodeViewer } from './components/CodeViewer';
import './index.css';

function App() {
  const [config, setConfig] = useState<DashboardConfig | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'dashboard' | 'code'>('dashboard');

  const handleGenerate = async (prompt: string) => {
    setIsLoading(true);
    setError(null);
    setConfig(null);
    setViewMode('dashboard');
    
    try {
      const generatedConfig = await generateDashboardConfig(prompt);
      setConfig(generatedConfig);
    } catch (err: any) {
      setError(err.message || "Failed to generate dashboard.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '40px 24px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ marginBottom: '40px', textAlign: 'center' }} className="animate-fade-in">
        <h1 style={{ fontSize: '3rem', marginBottom: '16px' }}>
          AI <span className="text-gradient">Dashboard Generator</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto' }}>
          Enter your prompt below and watch as AI generates a fully functional, highly aesthetic dashboard with interactive charts and data.
        </p>
      </header>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '40px' }}>
        <div className="animate-fade-in" style={{ animationDelay: '0.2s', display: 'flex', justifyContent: 'center' }}>
          <PromptInput onGenerate={handleGenerate} isLoading={isLoading} />
        </div>

        {error && (
          <div className="glass-panel" style={{ color: 'var(--accent-secondary)', textAlign: 'center', borderColor: 'var(--accent-secondary)' }}>
            <p>{error}</p>
          </div>
        )}

        {isLoading && (
          <div className="flex-center" style={{ flex: 1, flexDirection: 'column', gap: '16px', color: 'var(--text-secondary)' }}>
            <Loader2 size={48} className="spin" style={{ animation: 'spin 2s linear infinite', color: 'var(--accent-primary)' }} />
            <p>Synthesizing layout and generating data...</p>
            <style>{`
              @keyframes spin { 100% { transform: rotate(360deg); } }
            `}</style>
          </div>
        )}

        {config && !isLoading && (
          <div className="animate-fade-in" style={{ animationDelay: '0.1s', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
              <button
                onClick={() => setViewMode('dashboard')}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '10px 20px', borderRadius: '8px', border: '1px solid var(--panel-border)',
                  background: viewMode === 'dashboard' ? 'rgba(139, 92, 246, 0.15)' : 'transparent',
                  color: viewMode === 'dashboard' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  cursor: 'pointer', fontWeight: 500, transition: 'all 0.2s', backdropFilter: 'blur(10px)'
                }}
              >
                <LayoutDashboard size={18} /> View Dashboard
              </button>
              <button
                onClick={() => setViewMode('code')}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '10px 20px', borderRadius: '8px', border: '1px solid var(--panel-border)',
                  background: viewMode === 'code' ? 'rgba(139, 92, 246, 0.15)' : 'transparent',
                  color: viewMode === 'code' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  cursor: 'pointer', fontWeight: 500, transition: 'all 0.2s', backdropFilter: 'blur(10px)'
                }}
              >
                <Code size={18} /> View Code & Download
              </button>
            </div>
            
            {viewMode === 'dashboard' ? (
              <DashboardRenderer config={config} />
            ) : (
              <CodeViewer config={config} />
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
