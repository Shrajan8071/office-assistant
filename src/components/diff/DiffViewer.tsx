"use client";

import React, { useEffect, useRef } from 'react';
import { create } from 'jsondiffpatch';
import { format as formatHtml, showUnchanged, hideUnchanged } from 'jsondiffpatch/formatters/html';
import { GlassCard } from '../ui/GlassCard';

interface DiffViewerProps {
  left: any;
  right: any;
  showUnified?: boolean;
}

export function DiffViewer({ left, right, showUnified = false }: DiffViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      if (!left && !right) {
        containerRef.current.innerHTML = '<div class="flex h-full items-center justify-center text-white/50">Enter JSON above and click Compare.</div>';
        return;
      }

      try {
        const diffpatcher = create({
          objectHash: function(obj: any) {
            return obj.id || obj._id || obj.name || JSON.stringify(obj);
          }
        });
        
        const delta = diffpatcher.diff(left, right);

        if (delta) {
          const html = formatHtml(delta, left);
          containerRef.current.innerHTML = html || '';
          
          if (!showUnified) {
            // Show unchanged context if possible
            showUnchanged(true, containerRef.current);
          } else {
            hideUnchanged(containerRef.current);
          }
        } else {
          containerRef.current.innerHTML = '<div class="flex h-full items-center justify-center text-green-400 font-medium">JSON objects are identical.</div>';
        }
      } catch (err) {
        console.error("Diff error", err);
        containerRef.current.innerHTML = '<div class="flex h-full items-center justify-center text-red-400">Error generating diff. Ensure both JSON are valid.</div>';
      }
    }
  }, [left, right, showUnified]);

  return (
    <div 
      className="w-full h-full min-h-[200px] overflow-auto jsondiffpatch-dark-override" 
      ref={containerRef}
    />
  );
}
