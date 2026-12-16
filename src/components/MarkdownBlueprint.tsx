import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { ResolvedTheme } from '../hooks/useTheme';
import { MermaidDiagram } from './MermaidDiagram';

interface MarkdownBlueprintProps {
  markdown: string;
  theme: ResolvedTheme;
  mermaidLoading: string;
  mermaidError: string;
}

export function MarkdownBlueprint({
  markdown,
  theme,
  mermaidLoading,
  mermaidError,
}: MarkdownBlueprintProps) {
  return (
    <div className="prose-spec">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          table: ({ children }) => (
            <div className="spec-table-wrap">
              <table className="spec-table">{children}</table>
            </div>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target={href?.startsWith('http') ? '_blank' : undefined}
              rel={href?.startsWith('http') ? 'noreferrer' : undefined}
              className="prose-link"
            >
              {children}
            </a>
          ),
          pre: ({ children }) => <>{children}</>,
          code: ({ className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || '');
            const rawText = String(children).replace(/\n$/, '');

            if (match && match[1] === 'mermaid') {
              return (
                <MermaidDiagram
                  chart={rawText}
                  theme={theme}
                  loadingLabel={mermaidLoading}
                  errorLabel={mermaidError}
                />
              );
            }

            if (match || rawText.includes('\n')) {
              return (
                <pre className="spec-code-block">
                  <code className={className} {...props}>
                    {rawText}
                  </code>
                </pre>
              );
            }

            return (
              <code className="prose-inline-code" {...props}>
                {children}
              </code>
            );
          },
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
