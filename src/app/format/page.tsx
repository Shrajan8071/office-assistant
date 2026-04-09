"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Wand2, BriefcaseBusiness } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { JsonEditor } from '@/components/editor/JsonEditor';

export default function FormatPage() {
  const [input, setInput] = useState<string>("{\n\"name\":\"Antigravity\",\"status\":\"active\",\n\"features\":[\"format\",\"compare\"]\n}");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('json-format-input');
      if (saved) setInput(saved);
    } catch (e) {}
  }, []);

  useEffect(() => {
    localStorage.setItem('json-format-input', input);
  }, [input]);

  const handleFormat = () => {
    if (!input.trim()) {
      setError("Input cannot be empty.");
      return;
    }

    try {
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2);
      setInput(formatted);
      setError(null);
    } catch (e: any) {
      setError("Invalid JSON: " + e.message);
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-background relative">
      {/* Header */}
      <header className="h-16 shrink-0 bg-background/80 backdrop-blur-xl border-b border-white/10 flex items-center justify-between px-4 sm:px-6 z-50 sticky top-0">
        <div className="flex items-center gap-2 sm:gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full w-10 h-10 flex border border-white/5 hover:border-white/20 bg-white/5 shadow-sm hover:shadow-md transition-all">
              <BriefcaseBusiness className="w-5 h-5 text-white/70" />
            </Button>
          </Link>
          <h1 className="text-lg sm:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-white/70 tracking-tight">
            JSON Format
          </h1>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <Button onClick={handleFormat} className="gap-2 px-6 shadow-blue-500/30 shadow-lg bg-blue-600 hover:bg-blue-500 hover:shadow-blue-500/50">
            <Wand2 className="w-4 h-4" />
            Beautify
          </Button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col p-2 sm:p-4 gap-8 mb-8 max-w-[1200px] mx-auto w-full">
        <div className="h-[75vh] min-h-[500px] w-full">
          <JsonEditor 
            title="Raw JSON Input" 
            value={input} 
            onChange={(v) => {
              setInput(v || '');
              if (error) setError(null);
            }} 
            error={error}
          />
        </div>
      </div>
    </div>
  );
}
