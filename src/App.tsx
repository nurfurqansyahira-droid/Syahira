/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { LanguageMode } from './types';
import SubjectBio from './components/SubjectBio';
import SubjectChem from './components/SubjectChem';
import SubjectMath from './components/SubjectMath';
import SubjectAddMath from './components/SubjectAddMath';
import { 
  GraduationCap, 
  BookOpen, 
  Globe, 
  Search, 
  X,
  Dna,
  FlaskConical,
  Compass,
  Layers,
  Sparkles
} from 'lucide-react';

export default function App() {
  const [activeSubject, setActiveSubject] = useState<'biology' | 'chemistry' | 'math' | 'addmath'>('biology');
  const [langMode, setLangMode] = useState<LanguageMode>('bilingual');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showSearchSuggestion, setShowSearchSuggestion] = useState<boolean>(false);

  // Subject details matching
  const subjectsList = [
    { id: 'biology', name: { en: 'Biology', ms: 'Biologi' }, icon: Dna, color: 'text-emerald-600 bg-emerald-50 border-emerald-250 hover:bg-emerald-100', activeClass: 'bg-emerald-600 text-white border-emerald-600 shadow-sm' },
    { id: 'chemistry', name: { en: 'Chemistry', ms: 'Kimia' }, icon: FlaskConical, color: 'text-sky-600 bg-sky-50 border-sky-250 hover:bg-sky-100', activeClass: 'bg-sky-600 text-white border-sky-600 shadow-sm' },
    { id: 'math', name: { en: 'Mathematics', ms: 'Matematik' }, icon: Compass, color: 'text-indigo-600 bg-indigo-50 border-indigo-250 hover:bg-indigo-100', activeClass: 'bg-indigo-600 text-white border-indigo-600 shadow-sm' },
    { id: 'addmath', name: { en: 'Additional Mathematics', ms: 'Matematik Tambahan' }, icon: Layers, color: 'text-rose-600 bg-rose-50 border-rose-250 hover:bg-rose-100', activeClass: 'bg-rose-600 text-white border-rose-600 shadow-sm' }
  ] as const;

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setShowSearchSuggestion(val.trim().length > 0);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setShowSearchSuggestion(false);
  };

  // Search indexing and suggestions
  const searchIndex = [
    { keywords: ['mercury', 'merkuri', 'thermometer', 'termometer', 'spill', 'tumpahan'], subject: 'chemistry', label: { en: 'Chemistry: Mercury spill action guide', ms: 'Kimia: Pengurusan tumpahan merkuri' } },
    { keywords: ['chemical', 'chemical storage', 'sodium', 'natrium', 'potassium', 'paraﬁn'], subject: 'chemistry', label: { en: 'Chemistry: Safe storage under paraffin oil', ms: 'Kimia: Kaedah simpan natrium reaktif' } },
    { keywords: ['waste', 'autoclave', 'biohazard', 'biological sisa', 'sisa tajam', 'sisa biologi'], subject: 'biology', label: { en: 'Biology: Managing sisa biologi Category A-D', ms: 'Biologi: Melupus bahan buangan biobahaya' } },
    { keywords: ['magnification', 'pembesaran', 'specimen', 'actual size', 'drawing size'], subject: 'biology', label: { en: 'Biology: Drawing size magnification calculator', ms: 'Biologi: Kira gandaan lukisan spesimen' } },
    { keywords: ['quadratic', 'kuadratik', 'parabola', 'axis of symmetry', 'paksi simetri', 'roots', 'factors'], subject: 'math', label: { en: 'Maths: Axis of symmetry & roots calculator', ms: 'Matematik: Paksi simetri & punca kuadratik' } },
    { keywords: ['composite', 'gubahan', 'fg(x)', 'gf(x)', 'inverse', 'songsang', 'f-1(x)', 'relation', 'function'], subject: 'addmath', label: { en: 'Add Maths: Composite & inverse function step-by-step', ms: 'Mat-Tambahan: Jalan kerja fungsi gubahan & songsang' } }
  ];

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return searchIndex.filter(index => 
      index.keywords.some(kw => kw.includes(query))
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased flex flex-col justify-between">
      
      {/* 1. TOP HEADER NAVIGATION AND BRANDING */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
          
          {/* Logo & title context */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-sm ring-2 ring-indigo-100 shrink-0">
              <GraduationCap size={22} />
            </div>
            <div className="text-left leading-tight">
              <h1 id="app-title" className="text-base md:text-lg font-black tracking-tight text-slate-900">
                SPM Chapter 1 Study Hub
              </h1>
              <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
                KSSM Form 4 Syllabus Guide • DLP
              </p>
            </div>
          </div>

          {/* Search Box */}
          <div className="hidden md:block relative flex-1 max-w-xs">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
              <Search size={15} />
            </div>
            <input
              id="global-search-input"
              type="text"
              placeholder={langMode === 'malay' ? "Cari tajuk pembelajaran..." : "Search subtopics..."}
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-9 pr-8 py-1.5 rounded-full bg-slate-100 border border-transparent text-xs focus:bg-white focus:border-slate-350 focus:outline-none transition-all placeholder-slate-400"
            />
            {searchQuery && (
              <button 
                onClick={clearSearch} 
                className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600"
              >
                <X size={14} />
              </button>
            )}

            {/* Suggestions Overlay */}
            {showSearchSuggestion && searchResults.length > 0 && (
              <div className="absolute top-11 left-0 w-full bg-white border border-slate-200 rounded-xl shadow-lg p-2 z-50 space-y-1">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1 block">
                  {langMode === 'malay' ? 'Pautan Topik Ditemui' : 'Found Topic Links'}
                </span>
                {searchResults.map((result, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveSubject(result.subject);
                      clearSearch();
                    }}
                    className="w-full text-left px-2 py-1.5 rounded-lg text-[11px] hover:bg-slate-50 text-slate-700 font-medium transition-all flex items-center justify-between"
                  >
                    <span>{langMode === 'malay' ? result.label.ms : result.label.en}</span>
                    <Sparkles size={11} className="text-yellow-500 shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 4. DUAL LANGUAGE PROGRAMME (DLP) SWITCHER */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-full relative shrink-0">
            <div className="absolute left-3 z-0 pointer-events-none opacity-40 text-slate-600 hidden lg:block">
              <Globe size={12} />
            </div>
            <button
              id="btn-lang-en"
              onClick={() => setLangMode('english')}
              className={`px-3 py-1 text-[10px] md:text-xs font-bold rounded-full transition-all cursor-pointer ${
                langMode === 'english'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              EN
            </button>
            <button
              id="btn-lang-ms"
              onClick={() => setLangMode('malay')}
              className={`px-3 py-1 text-[10px] md:text-xs font-bold rounded-full transition-all cursor-pointer ${
                langMode === 'malay'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              BM
            </button>
            <button
              id="btn-lang-dlp"
              onClick={() => setLangMode('bilingual')}
              className={`px-3 py-1 text-[10px] md:text-xs font-bold rounded-full transition-all cursor-pointer ${
                langMode === 'bilingual'
                  ? 'bg-indigo-600 text-white shadow-sm font-extrabold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              DLP
            </button>
          </div>

        </div>
      </header>

      {/* Mobile search bar */}
      <div className="block md:hidden border-b border-slate-200 bg-white px-4 py-2 relative">
        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
            <Search size={14} />
          </div>
          <input
            id="mobile-search-input"
            type="text"
            placeholder={langMode === 'malay' ? "Cari tajuk pembelajaran..." : "Search subtopics..."}
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full pl-9 pr-8 py-1.5 rounded-full bg-slate-100 border border-transparent text-xs focus:bg-white focus:border-slate-350 focus:outline-none transition-all placeholder-slate-400"
          />
          {searchQuery && (
            <button 
              onClick={clearSearch} 
              className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* mobile suggestions overlay */}
        {showSearchSuggestion && searchResults.length > 0 && (
          <div className="absolute left-4 right-4 bg-white border border-slate-200 rounded-xl shadow-lg mt-1 p-2 z-50 space-y-1">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1 block">
              {langMode === 'malay' ? 'Pautan Topik Dimenangi' : 'Suggested Topic Links'}
            </span>
            {searchResults.map((result, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setActiveSubject(result.subject);
                  clearSearch();
                }}
                className="w-full text-left px-2 py-1.5 rounded-lg text-xs hover:bg-slate-50 text-slate-700 font-medium transition-all"
              >
                {langMode === 'malay' ? result.label.ms : result.label.en}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* MAIN CONTAINER CONTENT SECTION */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 md:p-6 space-y-6">

        {/* 2. SUBJECT TAB SELECTOR NAVIGATION BANNER */}
        <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1 block">
            {langMode === 'malay' ? 'PILIH SUBJEK KSSM SPM' : 'SELECT KSSM SPM SUBJECT'}
          </span>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {subjectsList.map((sub) => {
              const IconComp = sub.icon;
              const isActive = activeSubject === sub.id;

              return (
                <button
                  id={`tab-btn-${sub.id}`}
                  key={sub.id}
                  onClick={() => {
                    setActiveSubject(sub.id);
                    clearSearch();
                  }}
                  className={`py-3.5 px-4 rounded-xl border font-bold text-xs md:text-sm tracking-wide transition-all duration-200 cursor-pointer flex items-center gap-2.5 justify-center md:justify-start ${
                    isActive ? sub.activeClass : `${sub.color} border-slate-200`
                  }`}
                >
                  <IconComp size={18} className="shrink-0" />
                  <span>{langMode === 'malay' ? sub.name.ms : sub.name.en}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. DYNAMIC CONTAINER MOUNT PATH */}
        <div className="mb-8">
          {activeSubject === 'biology' && <SubjectBio langMode={langMode} />}
          {activeSubject === 'chemistry' && <SubjectChem langMode={langMode} />}
          {activeSubject === 'math' && <SubjectMath langMode={langMode} />}
          {activeSubject === 'addmath' && <SubjectAddMath langMode={langMode} />}
        </div>

      </main>

      {/* FOOTER SECTION */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12 text-center text-xs text-slate-450 font-normal">
        <div className="max-w-6xl mx-auto px-4 space-y-1">
          <p>
            Designed purely for Malaysian High School Students following the KSSM Dual Language Programme (DLP) syllabus.
          </p>
          <p className="text-slate-400">
            Form 4 Chapter 1 Comprehensive Study Aid • Biology, Chemistry, Mathematics, & Additional Mathematics
          </p>
        </div>
      </footer>

    </div>
  );
}
