"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Play, BriefcaseBusiness } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { JsonEditor } from '@/components/editor/JsonEditor';
import { DiffViewer } from '@/components/diff/DiffViewer';

export default function ComparePage() {
  const [leftInput, setLeftInput] = useState<string>("{\n  \"name\": \"Antigravity\",\n  \"version\": \"1.0\",\n  \"features\": [\"fast\", \"secure\"]\n}");
  const [rightInput, setRightInput] = useState<string>("{\n  \"name\": \"Antigravity\",\n  \"version\": \"2.0\",\n  \"features\": [\"fast\", \"secure\", \"glassmorphism\"]\n}");
  
  const [leftParsed, setLeftParsed] = useState<any>(null);
  const [rightParsed, setRightParsed] = useState<any>(null);
  
  const [leftError, setLeftError] = useState<string | null>(null);
  const [rightError, setRightError] = useState<string | null>(null);

  const [hasCompared, setHasCompared] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    try {
      const savedLeft = localStorage.getItem('json-compare-left');
      const savedRight = localStorage.getItem('json-compare-right');
      if (savedLeft) setLeftInput(savedLeft);
      if (savedRight) setRightInput(savedRight);
    } catch (e) {}
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem('json-compare-left', leftInput);
    localStorage.setItem('json-compare-right', rightInput);
  }, [leftInput, rightInput]);

  const handleCompare = () => {
    let lParsed, rParsed;
    let lErr = null;
    let rErr = null;

    if (!leftInput.trim()) lErr = "Input A cannot be empty.";
    if (!rightInput.trim()) rErr = "Input B cannot be empty.";

    try {
      if (!lErr) lParsed = JSON.parse(leftInput);
    } catch (e: any) {
      lErr = "Invalid JSON in Input A: " + e.message;
    }

    try {
      if (!rErr) rParsed = JSON.parse(rightInput);
    } catch (e: any) {
      rErr = "Invalid JSON in Input B: " + e.message;
    }

    setLeftError(lErr);
    setRightError(rErr);

    if (!lErr && !rErr) {
      setLeftParsed(lParsed);
      setRightParsed(rParsed);
      setHasCompared(true);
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
          <h1 className="text-lg sm:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70 tracking-tight">
            JSON Compare
          </h1>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <Button onClick={handleCompare} className="gap-2 px-4 flex-1 sm:px-6 shadow-accent/40 shadow-lg">
            <Play className="w-4 h-4 fill-current" />
            Compare
          </Button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col p-2 sm:p-4 gap-8 mb-8 max-w-[1600px] mx-auto w-full">
        
        {/* Editors Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:h-[60vh] lg:min-h-[400px]">
          <div className="h-[45vh] min-h-[350px] lg:h-full lg:min-h-0">
            <JsonEditor 
              title="Input A (Original)" 
              value={leftInput} 
              onChange={(v) => setLeftInput(v || '')} 
              error={leftError}
            />
          </div>
          <div className="h-[45vh] min-h-[350px] lg:h-full lg:min-h-0">
            <JsonEditor 
              title="Input B (Modified)" 
              value={rightInput} 
              onChange={(v) => setRightInput(v || '')} 
              error={rightError}
            />
          </div>
        </div>

        {/* Diff Result Area */}
        <div className={`transition-all duration-500 ease-in-out glass rounded-2xl border border-white/5 relative flex flex-col shadow-2xl ${hasCompared ? 'opacity-100 min-h-[400px]' : 'h-0 opacity-0 overflow-hidden border-none p-0 hidden'}`}>
          {hasCompared && (
            <>
              <div className="h-10 border-b border-white/10 bg-white/5 flex items-center justify-between px-4 shrink-0 rounded-t-2xl">
                <h3 className="text-sm font-semibold tracking-wider text-white/90 uppercase">Diff Output</h3>
              </div>
              <div className="flex-1 p-2 rounded-b-2xl bg-black/20 text-base">
                <DiffViewer 
                  left={leftParsed} 
                  right={rightParsed} 
                  showUnified={false} 
                />
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
