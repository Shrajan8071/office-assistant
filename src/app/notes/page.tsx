"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Book, Plus, Trash2, Edit3, BriefcaseBusiness } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface Note {
  id: string;
  title: string;
  content: string;
  updatedAt: number;
}

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  // Load notes
  useEffect(() => {
    try {
      const saved = localStorage.getItem('json-notes-data');
      if (saved) {
        const parsed = JSON.parse(saved);
        const migrated = parsed.map((n: any) => {
          if (n.text !== undefined) {
            const lines = n.text.split('\n');
            return { id: n.id, title: lines[0] || "", content: lines.slice(1).join('\n').trim(), updatedAt: n.updatedAt };
          }
          return { id: n.id, title: n.title || "", content: n.content || "", updatedAt: n.updatedAt };
        });
        setNotes(migrated);
      } else {
        // Initial example note
        const initialNote = {
          id: Date.now().toString(),
          title: "Welcome to Notes!",
          content: "This is a simple, auto-saving note taking interface that persists your data strictly in your browser.",
          updatedAt: Date.now()
        };
        setNotes([initialNote]);
      }
    } catch (e) { }
    setMounted(true);
  }, []);

  // Save notes whenever they change
  useEffect(() => {
    if (mounted) {
      localStorage.setItem('json-notes-data', JSON.stringify(notes));
    }
  }, [notes, mounted]);

  const handleAddNote = () => {
    const newNote = {
      id: Date.now().toString(),
      title: "",
      content: "",
      updatedAt: Date.now()
    };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
  };

  const handleUpdateNote = (id: string, title: string, content: string) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, title, content, updatedAt: Date.now() } : n));
  };

  const handleDeleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
    if (activeNoteId === id) {
      setActiveNoteId(null);
    }
  };

  const activeNote = notes.find(n => n.id === activeNoteId);

  // Sort notes by latest first
  const sortedNotes = [...notes].sort((a, b) => b.updatedAt - a.updatedAt);



  if (!mounted) return <div className="min-h-screen bg-background" />;

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-background relative overflow-hidden">
      {/* Header */}
      <header className="h-16 shrink-0 bg-background/80 backdrop-blur-xl border-b border-white/10 flex items-center justify-between px-4 sm:px-6 z-50 sticky top-0">
        <div className="flex items-center gap-2 sm:gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full w-10 h-10 flex border border-white/5 hover:border-white/20 bg-white/5 shadow-sm hover:shadow-md transition-all">
              <BriefcaseBusiness className="w-5 h-5 text-white/70" />
            </Button>
          </Link>
          <h1 className="text-lg sm:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-white/70 tracking-tight flex items-center gap-2">
            <Book className="hidden sm:block w-5 h-5 text-emerald-400" />
            Scratchpad
          </h1>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <Button onClick={handleAddNote} className="gap-2 px-4 shadow-emerald-500/30 shadow-lg bg-emerald-600 hover:bg-emerald-500 hover:shadow-emerald-500/50">
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Note</span>
          </Button>
        </div>
      </header>

      {/* Main Container - Responsive Layout */}
      <div className="flex-1 flex overflow-hidden max-w-[1600px] w-full mx-auto relative group">
        
        {/* Sidebar */}
        <div className={`
          w-full md:w-[350px] lg:w-[400px] shrink-0 border-r border-white/5 bg-black/20 overflow-y-auto
          ${activeNoteId ? 'hidden md:block' : 'block'}
        `}>
          {sortedNotes.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-8 opacity-50 h-[50vh]">
              <Edit3 className="w-12 h-12 mb-4" />
              <p>No notes found.</p>
            </div>
          ) : (
            <div className="p-2 space-y-1">
              {sortedNotes.map(n => (
                <div 
                  key={n.id}
                  onClick={() => setActiveNoteId(n.id)}
                  className={`
                    p-4 rounded-xl cursor-pointer transition-all border
                    ${activeNoteId === n.id 
                      ? 'bg-emerald-500/10 border-emerald-500/30 shadow-inner' 
                      : 'bg-transparent border-transparent hover:bg-white/5'}
                  `}
                >
                  <h3 className="font-semibold text-white/90 truncate text-sm">
                    {n.title || "New Note"}
                  </h3>
                  <div className="flex items-center justify-between mt-1 text-xs">
                    <p className="text-white/40 truncate pr-4">
                      {n.content ? n.content.substring(0, 50) : "No content"}
                    </p>
                    <span className="text-white/30 shrink-0 tabular-nums">
                      {new Date(n.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Editor Area */}
        <div className={`
          flex-1 bg-transparent relative flex flex-col 
          ${activeNoteId ? 'flex' : 'hidden md:flex'}
        `}>
          {activeNote ? (
            <>
              {/* Mobile back trigger */}
              <div className="md:hidden flex items-center justify-between p-3 border-b border-white/5 bg-black/20">
                <Button variant="ghost" size="sm" onClick={() => setActiveNoteId(null)} className="h-8 text-emerald-400 p-0 hover:bg-transparent">
                  <ArrowLeft className="w-4 h-4 mr-1" /> Back
                </Button>
                <Button variant="ghost" size="icon" onClick={() => handleDeleteNote(activeNote.id)} className="text-white/40 hover:text-red-400">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              {/* Editor Header Desktop */}
              <div className="hidden md:flex justify-end p-4">
                 <Button variant="ghost" size="icon" onClick={() => handleDeleteNote(activeNote.id)} className="text-white/40 hover:text-red-400 hover:bg-red-400/10">
                  <Trash2 className="w-5 h-5" />
                </Button>
              </div>

              <div className="flex-1 flex flex-col pt-2">
                <input 
                  type="text"
                  className="w-full bg-transparent outline-none text-2xl font-bold text-white/90 placeholder:text-white/30 px-4 md:px-8 mt-2 mb-4"
                  placeholder="Note Title..."
                  value={activeNote.title}
                  onChange={(e) => handleUpdateNote(activeNote.id, e.target.value, activeNote.content)}
                />
                <textarea
                  className="flex-1 w-full bg-transparent resize-none outline-none px-4 md:px-8 text-white/80 font-mono text-sm leading-relaxed placeholder:text-white/20"
                  placeholder="Notes content..."
                  value={activeNote.content}
                  onChange={(e) => handleUpdateNote(activeNote.id, activeNote.title, e.target.value)}
                />
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center opacity-30">
              <Book className="w-24 h-24 mb-6" />
              <p className="text-lg">Select a note or create a new one.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
