import Link from 'next/link';
import { Columns, Wand2, Book, Timer, BriefcaseBusiness } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex-1 flex flex-col items-center p-6 relative min-h-screen bg-background overflow-hidden">
      {/* Decorative ultra-ambient gradient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[600px] sm:h-[800px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Assistant Logo Header */}
      <div className="z-10 text-center mt-12 sm:mt-24 mb-16 animate-in fade-in slide-in-from-top-8 duration-700">
        <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-white/5 border border-white/10 mb-6 backdrop-blur-md shadow-2xl">
           <BriefcaseBusiness className="w-8 h-8 sm:w-10 sm:h-10 text-white/90" />
        </div>
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white mb-3">
          Workspace
        </h1>
        <p className="text-white/40 text-base sm:text-lg max-w-sm mx-auto font-light">
          Your minimalist digital assistant.
        </p>
      </div>

      {/* Springboard iOS Grid */}
      <div className="z-10 grid grid-cols-2 gap-4 sm:gap-8 w-full max-w-xl px-2 sm:px-4 animate-in fade-in slide-in-from-bottom-12 duration-1000">
        
        {/* Tool: Compare */}
        <Link href="/compare" className="group flex flex-col items-center justify-center aspect-square glass rounded-[2.5rem] border border-white/5 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.08] transition-all duration-500 cursor-pointer p-6 shadow-xl hover:shadow-2xl hover:-translate-y-1">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-500 shadow-inner">
            <Columns className="w-8 h-8 sm:w-10 sm:h-10 text-indigo-300" />
          </div>
          <span className="font-medium tracking-wide text-white/90 text-sm sm:text-base">Compare</span>
        </Link>
        
        {/* Tool: Format */}
        <Link href="/format" className="group flex flex-col items-center justify-center aspect-square glass rounded-[2.5rem] border border-white/5 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.08] transition-all duration-500 cursor-pointer p-6 shadow-xl hover:shadow-2xl hover:-translate-y-1">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-white/10 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-500 shadow-inner">
            <Wand2 className="w-8 h-8 sm:w-10 sm:h-10 text-blue-300" />
          </div>
          <span className="font-medium tracking-wide text-white/90 text-sm sm:text-base">Format</span>
        </Link>

        {/* Tool: Notes */}
        <Link href="/notes" className="group flex flex-col items-center justify-center aspect-square glass rounded-[2.5rem] border border-white/5 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.08] transition-all duration-500 cursor-pointer p-6 shadow-xl hover:shadow-2xl hover:-translate-y-1">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-white/10 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-500 shadow-inner">
            <Book className="w-8 h-8 sm:w-10 sm:h-10 text-emerald-300" />
          </div>
          <span className="font-medium tracking-wide text-white/90 text-sm sm:text-base">Notes</span>
        </Link>

        {/* Tool: Focus */}
        <Link href="/pomodoro" className="group flex flex-col items-center justify-center aspect-square glass rounded-[2.5rem] border border-white/5 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.08] transition-all duration-500 cursor-pointer p-6 shadow-xl hover:shadow-2xl hover:-translate-y-1">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-rose-500/20 to-orange-500/20 border border-white/10 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-500 shadow-inner">
            <Timer className="w-8 h-8 sm:w-10 sm:h-10 text-rose-300" />
          </div>
          <span className="font-medium tracking-wide text-white/90 text-sm sm:text-base">Focus</span>
        </Link>

      </div>
    </div>
  );
}
