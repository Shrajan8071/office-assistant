"use client";

import React, { useRef } from 'react';
import Editor, { useMonaco } from '@monaco-editor/react';
import { Button } from '../ui/Button';
import { Wand2, AlertCircle } from 'lucide-react';

interface JsonEditorProps {
  value: string;
  onChange: (value: string | undefined) => void;
  title: string;
  error?: string | null;
}

export function JsonEditor({ value, onChange, title, error }: JsonEditorProps) {
  const monaco = useMonaco();
  const editorRef = useRef<any>(null);

  React.useEffect(() => {
    // Suppress Monaco's internal cancellation errors from bubbling up to Next.js Error Overlay
    const handleRejection = (event: PromiseRejectionEvent) => {
      if (event.reason && event.reason.type === 'cancelation') {
        event.preventDefault();
      }
      if (event.reason && event.reason.name === 'Canceled') {
        event.preventDefault();
      }
    };
    window.addEventListener('unhandledrejection', handleRejection);

    if (monaco) {
      monaco.editor.defineTheme('dark-glass', {
        base: 'vs-dark',
        inherit: true,
        rules: [],
        colors: {
          'editor.background': '#0f111a00',
          'editor.lineHighlightBackground': '#ffffff08',
        }
      });
      monaco.editor.setTheme('dark-glass');
    }

    return () => {
      window.removeEventListener('unhandledrejection', handleRejection);
    };
  }, [monaco]);

  const handleEditorDidMount = (editor: any) => {
    editorRef.current = editor;
  };

  const formatJson = () => {
    try {
      if (!value.trim()) return;
      const parsed = JSON.parse(value);
      const formatted = JSON.stringify(parsed, null, 2);
      onChange(formatted);
    } catch (e) {
      // Fallback to Monaco's active formatter if JSON is malformed
      if (editorRef.current) {
        editorRef.current.getAction('editor.action.formatDocument').run();
      }
    }
  };

  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex justify-between items-center mb-3 px-2">
        <h3 className="text-sm font-semibold tracking-wider text-white/90 uppercase">{title}</h3>
        <Button variant="ghost" size="sm" onClick={formatJson} className="h-8 gap-2 text-xs">
          <Wand2 className="w-3.5 h-3.5" />
          Format
        </Button>
      </div>
      <div className={`flex-1 min-h-[300px] sm:min-h-0 glass rounded-2xl overflow-hidden relative transition-all duration-300 ${error ? 'ring-2 ring-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.2)]' : 'ring-1 ring-white/10 hover:ring-white/20'}`}>
        <div className="h-full w-full py-4 bg-black/20">
          <Editor
            height="100%"
            defaultLanguage="json"
            value={value}
            onChange={onChange}
            theme="dark-glass"
            onMount={handleEditorDidMount}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
              padding: { top: 0, bottom: 0 },
              lineNumbersMinChars: 3,
              formatOnPaste: true,
              scrollBeyondLastLine: false,
              wordWrap: 'on',
              renderLineHighlight: 'all',
              smoothScrolling: true,
              scrollbar: {
                alwaysConsumeMouseWheel: false,
              },
              accessibilitySupport: 'off',
            }}
          />
        </div>
        {error && (
          <div className="absolute bottom-4 left-4 right-4 bg-red-500/10 border border-red-500/20 backdrop-blur-md rounded-xl text-red-200 text-xs px-4 py-3 flex items-start gap-3 z-10">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="leading-relaxed">{error}</span>
          </div>
        )}
      </div>
    </div>
  );
}
