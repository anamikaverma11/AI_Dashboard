import { useState, useMemo } from 'react';
import { Download, FileCode, FileJson, FileType2, FileText } from 'lucide-react';
import type { DashboardConfig } from '../services/aiGenerator';
import JSZip from 'jszip';

// @ts-ignore
import indexCssRaw from '../index.css?raw';
// @ts-ignore
import dashboardRendererRaw from './DashboardRenderer.tsx?raw';
// @ts-ignore
import aiGeneratorRaw from '../services/aiGenerator.ts?raw';

interface CodeViewerProps {
  config: DashboardConfig;
}

export function CodeViewer({ config }: CodeViewerProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [activeFile, setActiveFile] = useState('src/App.tsx');

  const files = useMemo(() => {
    const packageJson = {
      name: "ai-dashboard",
      version: "1.0.0",
      type: "module",
      scripts: {
        dev: "vite",
        build: "tsc && vite build",
        preview: "vite preview"
      },
      dependencies: {
        react: "^18.2.0",
        "react-dom": "^18.2.0",
        "lucide-react": "^0.344.0",
        recharts: "^2.12.2",
        "framer-motion": "^11.0.8"
      },
      devDependencies: {
        "@types/react": "^18.2.64",
        "@types/react-dom": "^18.2.21",
        "@vitejs/plugin-react": "^4.2.1",
        typescript: "^5.2.2",
        vite: "^5.1.6"
      }
    };

    const indexHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>AI Generated Dashboard</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`;

    const viteConfig = `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})`;

    const mainTsx = `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`;

    const appTsx = `import { DashboardRenderer } from './components/DashboardRenderer';
import type { DashboardConfig } from './services/aiGenerator';
import './index.css';

const config: DashboardConfig = ${JSON.stringify(config, null, 2)};

function App() {
  return (
    <div className="container" style={{ padding: '40px 24px', minHeight: '100vh' }}>
      <DashboardRenderer config={config} />
    </div>
  );
}

export default App;`;

    return [
      { name: 'package.json', content: JSON.stringify(packageJson, null, 2), icon: FileJson },
      { name: 'vite.config.ts', content: viteConfig, icon: FileType2 },
      { name: 'index.html', content: indexHtml, icon: FileCode },
      { name: 'src/main.tsx', content: mainTsx, icon: FileType2 },
      { name: 'src/App.tsx', content: appTsx, icon: FileType2 },
      { name: 'src/index.css', content: indexCssRaw, icon: FileText },
      { name: 'src/components/DashboardRenderer.tsx', content: dashboardRendererRaw, icon: FileType2 },
      { name: 'src/services/aiGenerator.ts', content: aiGeneratorRaw, icon: FileType2 }
    ];
  }, [config]);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const zip = new JSZip();
      files.forEach(f => {
        zip.file(f.name, f.content);
      });
      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'ai-dashboard.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Failed to generate zip", err);
    } finally {
      setIsDownloading(false);
    }
  };

  const activeContent = files.find(f => f.name === activeFile)?.content || '';

  return (
    <div className="glass-panel animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Generated Project Files</h2>
          <p style={{ color: 'var(--text-secondary)' }}>You can view all generated files or download the full Vite React project.</p>
        </div>
        <button 
          onClick={handleDownload}
          disabled={isDownloading}
          style={{ 
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '12px 24px', background: 'var(--accent-primary)',
            color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer',
            fontWeight: 600, transition: 'all 0.2s', opacity: isDownloading ? 0.7 : 1
          }}
          className="download-btn"
        >
          <Download size={20} />
          {isDownloading ? 'Packaging...' : 'Download Full ZIP'}
        </button>
      </div>

      <div style={{ display: 'flex', gap: '0', background: '#0a0a0c', borderRadius: '8px', border: '1px solid var(--panel-border)', overflow: 'hidden', minHeight: '500px' }}>
        {/* Sidebar */}
        <div style={{ width: '250px', borderRight: '1px solid var(--panel-border)', background: 'rgba(255, 255, 255, 0.02)', padding: '12px 0' }}>
          <div style={{ padding: '0 16px 8px', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', fontWeight: 600, letterSpacing: '0.05em' }}>
            Explorer
          </div>
          {files.map(f => {
            const Icon = f.icon;
            const isActive = activeFile === f.name;
            return (
              <button
                key={f.name}
                onClick={() => setActiveFile(f.name)}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '8px 16px', background: isActive ? 'rgba(139, 92, 246, 0.15)' : 'transparent',
                  color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  border: 'none', cursor: 'pointer', textAlign: 'left', fontSize: '0.875rem',
                  borderLeft: `2px solid ${isActive ? 'var(--accent-primary)' : 'transparent'}`,
                  transition: 'all 0.2s'
                }}
              >
                <Icon size={16} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{f.name}</span>
              </button>
            );
          })}
        </div>

        {/* Editor Area */}
        <div style={{ flex: 1, padding: '20px', overflowX: 'auto', maxHeight: '600px', overflowY: 'auto' }}>
          <pre style={{ margin: 0, color: '#e2e8f0', fontFamily: 'monospace', fontSize: '0.875rem' }}>
            <code>{activeContent}</code>
          </pre>
        </div>
      </div>
      
      <style>{`
        .download-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
        }
        /* Custom scrollbar for editor */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        ::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.1); 
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1); 
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2); 
        }
      `}</style>
    </div>
  );
}
