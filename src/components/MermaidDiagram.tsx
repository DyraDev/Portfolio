import { useEffect, useId, useState } from 'react';
import type { ResolvedTheme } from '../hooks/useTheme';

interface MermaidDiagramProps {
  chart: string;
  theme: ResolvedTheme;
  loadingLabel: string;
  errorLabel: string;
}

function getThemeVariables(theme: ResolvedTheme) {
  if (theme === 'dark') {
    return {
      darkMode: true,
      background: '#111214',
      primaryColor: '#181a1e',
      primaryTextColor: '#ecebe6',
      primaryBorderColor: '#6e7480',
      lineColor: '#969ba5',
      secondaryColor: '#22252b',
      secondaryTextColor: '#ecebe6',
      secondaryBorderColor: '#6e7480',
      tertiaryColor: '#181a1e',
      tertiaryTextColor: '#ecebe6',
      tertiaryBorderColor: '#e8634f',
      edgeLabelBackground: '#181a1e',
      fontFamily: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, sans-serif",
      fontSize: '14px',
    };
  }

  return {
    darkMode: false,
    background: '#f5f4f0',
    primaryColor: '#ffffff',
    primaryTextColor: '#141517',
    primaryBorderColor: '#767a82',
    lineColor: '#4a4e57',
    secondaryColor: '#eae8e1',
    secondaryTextColor: '#141517',
    secondaryBorderColor: '#767a82',
    tertiaryColor: '#ffffff',
    tertiaryTextColor: '#141517',
    tertiaryBorderColor: '#b83422',
    edgeLabelBackground: '#ffffff',
    fontFamily: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    fontSize: '14px',
  };
}

export function MermaidDiagram({
  chart,
  theme,
  loadingLabel,
  errorLabel,
}: MermaidDiagramProps) {
  const reactId = useId();
  const [svgMarkup, setSvgMarkup] = useState<string>('');
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;

    async function renderChart() {
      setStatus('loading');
      try {
        const { default: mermaid } = await import('mermaid');
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: 'base',
          themeVariables: getThemeVariables(theme),
          flowchart: {
            curve: 'linear',
            padding: 14,
            nodeSpacing: 36,
            rankSpacing: 44,
          },
        });

        const safeId = `mmd-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}-${theme}-${Date.now()}`;
        const { svg } = await mermaid.render(safeId, chart);
        if (!cancelled) {
          setSvgMarkup(svg);
          setStatus('ready');
        }
      } catch {
        if (!cancelled) {
          setSvgMarkup('');
          setStatus('error');
        }
      }
    }

    void renderChart();

    return () => {
      cancelled = true;
    };
  }, [chart, theme, reactId]);

  if (status === 'loading') {
    return (
      <div className="mermaid-box" role="status" aria-live="polite">
        <p className="mono-meta">{loadingLabel}</p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="mermaid-box mermaid-box--error" role="alert">
        <p className="field-error">{errorLabel}</p>
        <pre className="spec-code-block">
          <code>{chart}</code>
        </pre>
      </div>
    );
  }

  return (
    <div
      className="mermaid-box mermaid-box--ready"
      dangerouslySetInnerHTML={{ __html: svgMarkup }}
    />
  );
}
