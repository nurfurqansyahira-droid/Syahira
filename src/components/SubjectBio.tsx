/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { 
  biologyChapters,
  biologyWasteItems, 
  cellOrganelles 
} from '../data/biologyData';
import { LanguageMode, PracticeQuestion } from '../types';
import { 
  Beaker, 
  ShieldAlert, 
  Trash2, 
  ClipboardCheck, 
  HelpCircle, 
  ArrowRight, 
  CheckCircle, 
  Calculator, 
  XCircle, 
  Play, 
  BookOpen, 
  Award,
  BookMarked,
  Sparkles,
  RotateCcw,
  Activity
} from 'lucide-react';

interface SubjectBioProps {
  langMode: LanguageMode;
}

export default function SubjectBio({ langMode }: SubjectBioProps) {
  const [selectedChapterId, setSelectedChapterId] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'notes' | 'activity' | 'quiz'>('notes');
  
  // Get active chapter object
  const activeChapter = useMemo(() => {
    return biologyChapters.find(ch => ch.id === selectedChapterId) || biologyChapters[0];
  }, [selectedChapterId]);

  // Quiz state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [answersHistory, setAnswersHistory] = useState<{ [key: number]: boolean }>({});

  // Chapter 1: Waste sorting game state
  const [selectedWasteId, setSelectedWasteId] = useState<string | null>(null);
  const [dragFeedback, setDragFeedback] = useState<string | null>(null);
  const [solvedWastes, setSolvedWastes] = useState<string[]>([]);
  const [wasteStatus, setWasteStatus] = useState<string>('Select an item from above to begin sorting!');

  // Chapter 1: Calculator state
  const [drawingSize, setDrawingSize] = useState<string>('30');
  const [drawingUnit, setDrawingUnit] = useState<'mm' | 'cm'>('mm');
  const [actualSize, setActualSize] = useState<string>('10');
  const [actualUnit, setActualUnit] = useState<'μm' | 'mm'>('μm');
  const [calcResult, setCalcResult] = useState<string | null>(null);
  const [calcSteps, setCalcSteps] = useState<string[]>([]);

  // Chapter 2: Organelle matching game state
  const [matchingScore, setMatchingScore] = useState<number>(0);
  const [selectedOrganelleId, setSelectedOrganelleId] = useState<string | null>(null);
  const [matchedOrganelleIds, setMatchedOrganelleIds] = useState<string[]>([]);
  const [organelleFeedback, setOrganelleFeedback] = useState<string>('Select an organelle, then click its matching function!');

  // Chapter 3: Tonicity simulator state
  const [simCellType, setSimCellType] = useState<'animal' | 'plant'>('animal');
  const [simSolution, setSimSolution] = useState<'hypotonic' | 'isotonic' | 'hypertonic'>('isotonic');

  // Bilingual text renderer helper
  const t = (text: { en: string; ms: string }) => {
    if (langMode === 'english') return text.en;
    if (langMode === 'malay') return text.ms;
    return `${text.en} (${text.ms})`;
  };

  const renderDLP = (text: { en: string; ms: string }) => {
    if (langMode === 'english') {
      return <span className="text-slate-800">{text.en}</span>;
    }
    if (langMode === 'malay') {
      return <span className="text-slate-800">{text.ms}</span>;
    }
    return (
      <span className="flex flex-col text-left">
        <span className="text-slate-800 font-medium">{text.en}</span>
        <span className="text-slate-500 font-normal italic text-xs border-t border-slate-100 mt-0.5 pt-0.5">{text.ms}</span>
      </span>
    );
  };

  // Magnification calculator
  const handleCalculateMagnification = () => {
    const dVal = parseFloat(drawingSize);
    const aVal = parseFloat(actualSize);
    
    if (isNaN(dVal) || isNaN(aVal) || dVal <= 0 || aVal <= 0) {
      setCalcResult(null);
      setCalcSteps([langMode === 'malay' ? 'Sila masukkan nombor positif yang sah.' : 'Please enter valid positive numbers.']);
      return;
    }

    // Convert to micrometers
    const dSizeInMicrons = drawingUnit === 'mm' ? dVal * 1000 : dVal * 10000;
    const aSizeInMicrons = actualUnit === 'μm' ? aVal : aVal * 1000;

    const magnification = dSizeInMicrons / aSizeInMicrons;
    const roundedMag = Math.round(magnification * 100) / 100;

    setCalcResult(`×${roundedMag.toLocaleString()}`);
    
    const step1En = `Step 1: Convert drawing size (${dVal} ${drawingUnit}) to micrometers (μm):\n${dVal} ${drawingUnit} = ${dSizeInMicrons.toLocaleString()} μm`;
    const step1Ms = `Langkah 1: Tukarkan saiz lukisan (${dVal} ${drawingUnit}) kepada mikrometer (μm):\n${dVal} ${drawingUnit} = ${dSizeInMicrons.toLocaleString()} μm`;

    const step2En = `Step 2: Convert actual specimen size (${aVal} ${actualUnit}) to micrometers (μm):\n${aVal} ${actualUnit} = ${aVal === aSizeInMicrons ? aVal : aSizeInMicrons} μm`;
    const step2Ms = `Langkah 2: Tukarkan saiz sebenar spesimen (${aVal} ${actualUnit}) kepada mikrometer (μm):\n${aVal} ${actualUnit} = ${aVal === aSizeInMicrons ? aVal : aSizeInMicrons} μm`;

    const step3En = `Step 3: Apply formula: Magnification = Drawing Size / Actual Size\nMagnification = ${dSizeInMicrons.toLocaleString()} / ${aSizeInMicrons.toLocaleString()} = ${roundedMag.toLocaleString()}`;
    const step3Ms = `Langkah 3: Guna formula: Pembesaran = Saiz Lukisan / Saiz Sebenar\nPembesaran = ${dSizeInMicrons.toLocaleString()} / ${aSizeInMicrons.toLocaleString()} = ${roundedMag.toLocaleString()}`;

    setCalcSteps([
      langMode === 'malay' ? step1Ms : step1En,
      langMode === 'malay' ? step2Ms : step2En,
      langMode === 'malay' ? step3Ms : step3En,
    ]);
  };

  // Sorting waste helper
  const handleSortWaste = (categoryLetter: string) => {
    if (!selectedWasteId) {
      setWasteStatus(langMode === 'malay' ? 'Sila pilih satu sisa biologi di atas dahulu!' : 'Please pick a biological waste item from above first!');
      return;
    }

    const item = biologyWasteItems.find(w => w.id === selectedWasteId);
    if (!item) return;

    if (item.category === categoryLetter) {
      setDragFeedback('correct');
      setSolvedWastes([...solvedWastes, item.id]);
      setWasteStatus(
        langMode === 'malay'
          ? `Tepat sekali! ${item.name.ms} dikategorikan dalam Kategori ${item.category} (${item.categoryName.ms}). Tindakan: ${item.action.ms}`
          : `Correct! ${item.name.en} is classified under Category ${item.category} (${item.categoryName.en}). Protocol: ${item.action.en}`
      );
      setSelectedWasteId(null);
    } else {
      setDragFeedback('incorrect');
      setWasteStatus(
        langMode === 'malay'
          ? `Kurang tepat. Cuba fikirkan semula struktur ${item.name.ms}. Adakah ia tajam, pepejal biasa, cecair, atau haiwan?`
          : `Incorrect placement. Consider the physical form of ${item.name.en}. Is it sharp, normal solid, liquid, or animal tissue?`
      );
    }
  };

  // Chapter 2: Organelle match validation
  const handleMatchOrganelle = (targetId: string) => {
    if (!selectedOrganelleId) {
      setOrganelleFeedback(langMode === 'malay' ? 'Sila pilih organel di sebelah kiri dahulu!' : 'Please select an organelle on the left first!');
      return;
    }

    if (selectedOrganelleId === targetId) {
      setMatchedOrganelleIds([...matchedOrganelleIds, targetId]);
      setMatchingScore(matchingScore + 10);
      setOrganelleFeedback(langMode === 'malay' ? 'Gandingan betul! +10 markah.' : 'Perfect match! +10 points.');
      setSelectedOrganelleId(null);
    } else {
      setOrganelleFeedback(langMode === 'malay' ? 'Salah padanan. Sila cuba lagi!' : 'Wrong mapping association. Try again!');
    }
  };

  // Quiz helper
  const handleAnswerClick = (optionKey: string) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(optionKey);
    const isCorrect = optionKey === activeChapter.questions[currentQuestionIndex]?.correctAnswer;
    
    setAnswersHistory({
      ...answersHistory,
      [currentQuestionIndex]: isCorrect
    });

    if (isCorrect) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    setShowHint(false);
    setShowSolution(false);
    
    if (currentQuestionIndex < activeChapter.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handleResetForNewChapter = (chapterId: number) => {
    setSelectedChapterId(chapterId);
    setActiveTab('notes');
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowHint(false);
    setShowSolution(false);
    setScore(0);
    setQuizFinished(false);
    setAnswersHistory({});
    
    // Reset activity states
    setSolvedWastes([]);
    setSelectedWasteId(null);
    setMatchedOrganelleIds([]);
    setSelectedOrganelleId(null);
    setMatchingScore(0);
    setWasteStatus('Select an item from above to begin sorting!');
    setOrganelleFeedback('Select an organelle, then click its matching function!');
  };

  return (
    <div className="space-y-6">
      {/* Subject Header Card */}
      <div className="bg-emerald-600 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 transform translate-y-4 translate-x-4">
          <BookOpen size={200} />
        </div>
        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap gap-2">
            <span className="bg-emerald-700/80 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase">
              KSSM SPM Biology
            </span>
            <span className="bg-emerald-500 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase">
              Form 4 High Yield
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight">
            {langMode === 'malay' ? 'Hab Kajian Biologi Tingkatan 4' : 'Form 4 Biology Study Hub'}
          </h2>
          <p className="text-emerald-100 max-w-2xl text-sm">
            {langMode === 'malay' 
              ? 'Terokai bab-bab penting Biologi KSSM dengan visual simulasi dinamik, pembina kemahiran bernilai, dan kuiz interaktif.' 
              : 'Explore core KSSM Biology chapters with interactive simulation sandboxes, skill builders, and gamified practice quizzes.'}
          </p>

          {/* Chapter Selector Navigation Pills */}
          <div className="pt-2 border-t border-emerald-500/40 mt-3">
            <div className="text-xs font-semibold text-emerald-100 mb-2">
              {langMode === 'malay' ? 'Pilih Bab Pembelajaran:' : 'Select Learning Chapter:'}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {biologyChapters.map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => handleResetForNewChapter(ch.id)}
                  className={`px-3 py-2 text-left rounded-xl transition-all ${
                    selectedChapterId === ch.id
                      ? 'bg-white text-emerald-800 font-bold shadow-sm ring-1 ring-emerald-500'
                      : 'bg-emerald-700/50 text-white hover:bg-emerald-700 hover:text-emerald-50'
                  }`}
                >
                  <div className="text-[10px] uppercase opacity-75 font-mono">Bab {ch.id}</div>
                  <div className="text-xs truncate font-sans">{t(ch.title)}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Chapter Metadata card */}
      <div className="bg-emerald-50 border border-emerald-200/50 rounded-xl p-5 space-y-1.5">
        <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
          <Sparkles className="animate-spin-slow text-emerald-600" size={16} />
          <span>{langMode === 'malay' ? 'Topik Aktif:' : 'Active Chapter Focus:'} Bab {activeChapter.id} - {t(activeChapter.title)}</span>
        </div>
        <p className="text-slate-600 text-xs leading-relaxed">
          {t(activeChapter.subTitle)}
        </p>
      </div>

      {/* Chapter Tabs Selector */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-1">
        <button
          onClick={() => setActiveTab('notes')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all flex items-center gap-2 ${
            activeTab === 'notes'
              ? 'bg-emerald-50 text-emerald-700 border-b-2 border-emerald-600'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <BookMarked size={16} />
          {langMode === 'malay' ? 'Nota Padat' : 'Study Notes'}
        </button>
        <button
          onClick={() => setActiveTab('activity')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all flex items-center gap-2 ${
            activeTab === 'activity'
              ? 'bg-emerald-50 text-emerald-700 border-b-2 border-emerald-600'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <Activity size={16} />
          {langMode === 'malay' ? 'Simulator & Aktiviti Interaktif' : 'Interactive Labs & Games'}
        </button>
        <button
          onClick={() => setActiveTab('quiz')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all flex items-center gap-2 ${
            activeTab === 'quiz'
              ? 'bg-emerald-50 text-emerald-700 border-b-2 border-emerald-600'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <ClipboardCheck size={16} />
          {langMode === 'malay' ? 'Latihan Format SPM' : 'SPM Practice Questions'}
        </button>
      </div>

      {/* CORE TAB CONTENT */}
      
      {/* 1. STUDY NOTES */}
      {activeTab === 'notes' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
          {/* Notes column - takes 2/3 space */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Intro Segment */}
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-3">
              <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                <Beaker size={20} className="text-emerald-600" />
                <span>{langMode === 'malay' ? 'Doktrin & Pengenalan Bab' : 'Chapter Core Syllabus'}</span>
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {t(activeChapter.intro)}
              </p>
            </div>

            {/* Custom Notes Section depending on bab */}
            {selectedChapterId === 1 && (
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-4">
                  <h4 className="font-bold text-slate-800 text-sm">1.1 {langMode === 'malay' ? 'Keselamatan & APD Makmal' : 'Lab PPE & Security Protocols'}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                      <span className="font-semibold text-slate-900">🥽 {langMode === 'malay' ? 'Gogal Keselamatan' : 'Safety Goggles'}</span>
                      <p className="text-slate-500 mt-1">{langMode === 'malay' ? 'Melindungi mara daripada tumpahan mikrob.' : 'Protects eyes from hazardous chemical splashes and harmful culture aerosols.'}</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                      <span className="font-semibold text-slate-900">🧤 {langMode === 'malay' ? 'Sarung Tangan' : 'Nitrile Gloves'}</span>
                      <p className="text-slate-500 mt-1">{langMode === 'malay' ? 'Melindungi kulit daripada pereputan jangkitan.' : 'Prevents contamination from pathogens and chemical biohazards.'}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-4">
                  <h4 className="font-bold text-slate-800 text-sm">1.2 {langMode === 'malay' ? 'Pengelasan Sisa Biobahaya' : 'Critical Biohazard Waste Classes'}</h4>
                  <div className="space-y-2">
                    {biologyWasteItems.map(w => (
                      <div key={w.id} className="p-3 rounded-lg border border-slate-200 bg-slate-50 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-xs shrink-0">
                            {w.category}
                          </span>
                          <span className="font-bold text-slate-800">{t(w.categoryName)}:</span>
                          <span className="text-slate-600 italic">{t(w.name)}</span>
                        </div>
                        <div className="text-slate-500 sm:text-right max-w-sm">
                          {t(w.action)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {selectedChapterId === 2 && (
              <div className="space-y-6">
                {/* Organelle Details */}
                <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-4">
                  <h4 className="font-bold text-slate-800 text-sm">2.1 {langMode === 'malay' ? 'Sruktur dan Peranan Organel Sel' : 'Organelle Structures and Functions'}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {cellOrganelles.map(org => (
                      <div key={org.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2">
                        <div className="flex items-center gap-1.5 justify-between">
                          <span className="font-bold text-emerald-800 text-xs">{t(org.name)}</span>
                          {org.plantOnly && (
                            <span className="bg-green-100 text-green-800 text-[9px] px-1.5 py-0.5 rounded font-black uppercase">
                              {langMode === 'malay' ? 'Tumbuhan Sahaja' : 'Plant Only'}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 font-medium">
                          Shape: <span className="text-slate-600 font-normal">{org.shape}</span>
                        </p>
                        <p className="text-xs text-slate-700">
                          {t(org.role)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Unicellular Organisms */}
                <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-3">
                  <h4 className="font-bold text-slate-800 text-sm">2.2 {langMode === 'malay' ? 'Adaptasi Hidup Amoeba sp. dan Paramecium sp.' : 'Adaptations of Amoeba sp. and Paramecium sp.'}</h4>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {langMode === 'malay'
                      ? 'Sebagai organisma unisel kolam air tawar yang hipotonik, air meresap masuk secara berterusan melalui osmosis. Oleh itu, vakuol mengecut akan mengisi air dan mengecut untuk memaksimumkan penyingkiran air keluar bagi mengisikan imbangan osmoregulasi sel.'
                      : 'As freshwater unicellular organisms, water constantly diffuses into the cell via osmosis. Contractile vacuoles collect this excess water and contract to pump it out of the membrane to balance osmotic levels and prevent cell lysis.'}
                  </p>
                  <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-100 text-[11px] text-emerald-800">
                    <strong>💡 KSSM Secret:</strong> {langMode === 'malay' ? 'Amoeba bergerak menggunakan pseudopodia (kaki palsu), manakala Paramecium sp. bergerak menggunakan denyutan silia.' : 'Amoeba sp. moves using pseudopodia (amoeboid movement) which also captures food via phagocytosis. Paramecium sp. moves via rhythmic ciliary beating.'}
                  </div>
                </div>
              </div>
            )}

            {selectedChapterId === 3 && (
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-4">
                  <h4 className="font-bold text-slate-800 text-sm">3.1 {langMode === 'malay' ? 'Pergerakan Bahan Merentasi Membran Plasma' : 'Movement across selective membranes'}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                      <span className="font-bold text-slate-900 block">⚡ {langMode === 'malay' ? 'Pengangkutan Pasif' : 'Passive Transport'}</span>
                      <p className="text-slate-500 leading-relaxed">
                        {langMode === 'malay' 
                          ? 'Pergerakan bahan mengikut kecerunan kepekatan (tinggi ke rendah) tanpa menggunakan tenaga ATP. Contoh: resapan ringkas, resapan berbantu, osmosis.' 
                          : 'Movement down the concentration gradient (from higher to lower density) without utilizing cellular ATP. Examples: simple diffusion, facilitated diffusion, osmosis.'}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                      <span className="font-bold text-slate-900 block">🔋 {langMode === 'malay' ? 'Pengangkutan Aktif' : 'Active Transport'}</span>
                      <p className="text-slate-500 leading-relaxed">
                        {langMode === 'malay' 
                          ? 'Pergerakan bahan menentang kecerunan kepekatan melalui protein pembawa, memerlukan tenaga ATP selular. Contoh: pam natrium-kalium.' 
                          : 'Movement against the concentration gradient (from lower to higher density) via carrier proteins using metabolic ATP. Examples: sodium-potassium pump.'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-4">
                  <h4 className="font-bold text-slate-800 text-sm">3.2 {langMode === 'malay' ? 'Kesan Larutan Tonisiti terhadap Sel' : 'Effects of Solution Tonicity on Cells'}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-center">
                    <div className="p-3 bg-red-50 text-red-950 border border-red-200 rounded-lg">
                      <span className="font-bold block text-red-700">{langMode === 'malay' ? 'Hipotonik' : 'Hypotonic'}</span>
                      <p className="text-[10px] text-slate-500 mt-1">Water enters cells</p>
                      <p className="font-semibold text-slate-800 mt-2">Animal: Hemolysis (Bursts)<br/>Plant: Turgid (Segah)</p>
                    </div>
                    <div className="p-3 bg-amber-50 text-amber-950 border border-amber-200 rounded-lg">
                      <span className="font-bold block text-amber-700">{langMode === 'malay' ? 'Isotonik' : 'Isotonic'}</span>
                      <p className="text-[10px] text-slate-500 mt-1">No net movement</p>
                      <p className="font-semibold text-slate-800 mt-2">Animal: Normal<br/>Plant: Flaccid (Lembik)</p>
                    </div>
                    <div className="p-3 bg-orange-50 text-orange-950 border border-orange-200 rounded-lg">
                      <span className="font-bold block text-orange-700">{langMode === 'malay' ? 'Hipertonik' : 'Hypertonic'}</span>
                      <p className="text-[10px] text-slate-500 mt-1">Water leaves cells</p>
                      <p className="font-semibold text-slate-800 mt-2">Animal: Crenation (Shrinks)<br/>Plant: Plasmolysis</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Sidebar glossary, formulas & examples */}
          <div className="space-y-6">
            
            {/* Glossary */}
            {activeChapter.definitions.length > 0 && (
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                <h4 className="text-emerald-800 font-bold text-base mb-4 flex items-center gap-2">
                  <HelpCircle size={18} />
                  {langMode === 'malay' ? 'Glosari Istilah' : 'Key Definitions'}
                </h4>
                <div className="space-y-4 text-xs">
                  {activeChapter.definitions.map((def, idx) => (
                    <div key={idx} className="border-b border-slate-200 pb-3 last:border-0 last:pb-0">
                      <span className="font-bold text-slate-900 block mb-1">
                        {langMode === 'malay' ? def.term.ms : def.term.en}
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        {langMode === 'malay' ? def.meaning.ms : def.meaning.en}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Formulas Box */}
            {activeChapter.formulas.length > 0 && (
              <div className="bg-emerald-50/50 p-6 rounded-xl border border-emerald-100">
                <h4 className="text-emerald-800 font-bold text-base mb-3 flex items-center gap-2">
                  <Calculator size={18} />
                  {langMode === 'malay' ? 'Formula & Hubungan' : 'Key Formulas'}
                </h4>
                <div className="space-y-4 text-xs">
                  {activeChapter.formulas.map((f, idx) => (
                    <div key={idx} className="space-y-2">
                      <span className="font-bold text-slate-900 block">
                        {langMode === 'malay' ? f.title.ms : f.title.en}
                      </span>
                      <div className="p-3 bg-white font-mono text-center rounded border border-emerald-200 text-sm overflow-x-auto text-slate-800">
                        {langMode === 'malay' ? f.plainText.ms : f.plainText.en}
                      </div>
                      <p className="text-slate-600 leading-relaxed">
                        {langMode === 'malay' ? f.explanation.ms : f.explanation.en}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Examples Box */}
            {activeChapter.examples.length > 0 && (
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-4">
                <h4 className="text-slate-900 font-bold text-base border-b pb-2">
                  {langMode === 'malay' ? 'Contoh Pengiraan SPM' : 'SPM Calculation Example'}
                </h4>
                {activeChapter.examples.map((ex) => (
                  <div key={ex.id} className="space-y-3 text-xs">
                    <span className="font-semibold text-emerald-700 block">
                      ★ {langMode === 'malay' ? ex.title.ms : ex.title.en}
                    </span>
                    <div className="bg-slate-50 p-3 rounded text-slate-700 leading-relaxed font-sans">
                      {langMode === 'malay' ? ex.problem.ms : ex.problem.en}
                    </div>
                    <div className="space-y-2 pl-2 border-l-2 border-emerald-200">
                      <span className="font-bold text-slate-800 block">{langMode === 'malay' ? 'Langkah Kerja:' : 'Working Steps:'}</span>
                      {ex.steps.map((st, sidx) => (
                        <p key={sidx} className="text-slate-600 whitespace-pre-line last:mb-0 mb-2">
                          {renderDLP(st)}
                        </p>
                      ))}
                    </div>
                    <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded font-semibold text-center border border-emerald-200">
                      {langMode === 'malay' ? ex.finalAnswer.ms : ex.finalAnswer.en}
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>
      )}

      {/* 2. LABS & INTERACTIVE GAMES */}
      {activeTab === 'activity' && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Chapter 1 Game: Waste Sorter & Magnificaton calculation */}
          {selectedChapterId === 1 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Biological waste sorter */}
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
                <div className="space-y-1 font-sans">
                  <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest block">Activity 1.1</span>
                  <h3 className="text-lg font-bold text-slate-900">{langMode === 'malay' ? 'Isih Sisa Biologi' : 'Biological Waste Sorter'}</h3>
                  <p className="text-xs text-slate-500">
                    {langMode === 'malay' 
                      ? 'Pilih satu bahan sisa di bawah, kemudian tekan kategori tong pelupusan yang betul untuk melupuskannya.' 
                      : 'Select a biological waste type, then send it to the correct container category for standard disposal.'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {biologyWasteItems.map((item) => {
                    const isSolved = solvedWastes.includes(item.id);
                    const isSelected = selectedWasteId === item.id;
                    
                    return (
                      <button
                        key={item.id}
                        disabled={isSolved}
                        onClick={() => {
                          setSelectedWasteId(item.id);
                          setDragFeedback(null);
                        }}
                        className={`p-3 rounded-xl border text-left transition-all ${item.color} ${
                          isSolved 
                            ? 'opacity-40 border-slate-200 bg-slate-100 cursor-not-allowed' 
                            : isSelected 
                              ? 'ring-2 ring-emerald-600 scale-[1.02] shadow-sm' 
                              : 'hover:shadow-sm cursor-pointer'
                        }`}
                      >
                        <h4 className="font-bold text-xs text-slate-800">{t(item.name)}</h4>
                        <span className="text-[9px] font-mono mt-1 block uppercase text-slate-400">
                          {isSolved ? '✓ SOLVED' : 'UNSORTED'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 border-t border-slate-100 text-center">
                  {['A', 'B', 'C', 'D'].map((letter) => (
                    <button
                      key={letter}
                      onClick={() => handleSortWaste(letter)}
                      className="p-3 rounded-lg border border-dashed border-slate-300 hover:border-emerald-500 bg-slate-50 hover:bg-emerald-50/10 text-xs transition-all cursor-pointer font-bold text-slate-700"
                    >
                      <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-800 flex items-center justify-center mx-auto mb-1 text-xs">
                        {letter}
                      </div>
                      <span>Category {letter}</span>
                    </button>
                  ))}
                </div>

                <div className={`p-3 rounded-lg text-xs leading-relaxed text-center font-medium ${
                  dragFeedback === 'correct' ? 'bg-emerald-50 text-emerald-800 border border-emerald-100' : dragFeedback === 'incorrect' ? 'bg-rose-50 text-rose-800' : 'bg-slate-50 text-slate-600'
                }`}>
                  {wasteStatus}
                </div>
              </div>

              {/* Magnification Calculator */}
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                <div className="space-y-1 font-sans">
                  <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest block">Activity 1.2</span>
                  <h3 className="text-lg font-bold text-slate-900">{langMode === 'malay' ? 'Kalkulator Pembesaran Spesimen' : 'Specimen Magnification Calculator'}</h3>
                  <p className="text-xs text-slate-500">
                    {langMode === 'malay' ? 'Kira pembesaran untuk mengesahkan lukisan spesimen makmal.' : 'Instantly evaluate actual biological micro sizes into drawing magnification scales.'}
                  </p>
                </div>

                <div className="space-y-3 pt-2 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-semibold text-slate-700 block mb-1">Drawing Size:</label>
                      <div className="flex gap-1.5">
                        <input
                          type="number"
                          value={drawingSize}
                          onChange={(e) => setDrawingSize(e.target.value)}
                          className="w-full px-2.5 py-1.5 border border-slate-300 rounded focus:border-emerald-500 bg-white"
                        />
                        <select
                          value={drawingUnit}
                          onChange={(e) => setDrawingUnit(e.target.value as 'mm' | 'cm')}
                          className="px-1 border border-slate-300 bg-slate-50 rounded"
                        >
                          <option value="mm">mm</option>
                          <option value="cm">cm</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-slate-700 block mb-1">Actual Size:</label>
                      <div className="flex gap-1.5">
                        <input
                          type="number"
                          value={actualSize}
                          onChange={(e) => setActualSize(e.target.value)}
                          className="w-full px-2.5 py-1.5 border border-slate-300 rounded focus:border-emerald-500 bg-white"
                        />
                        <select
                          value={actualUnit}
                          onChange={(e) => setActualUnit(e.target.value as 'μm' | 'mm')}
                          className="px-1 border border-slate-300 bg-slate-50 rounded"
                        >
                          <option value="μm">μm</option>
                          <option value="mm">mm</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleCalculateMagnification}
                    className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold cursor-pointer text-xs"
                  >
                    {langMode === 'malay' ? 'Kira Nisbah Gandaan' : 'Solve Magnification Scale'}
                  </button>

                  {calcSteps.length > 0 && (
                    <div className="p-3 bg-emerald-50/50 rounded border border-emerald-100 text-[11px] space-y-1 text-slate-700">
                      <span className="font-bold text-slate-800">Formula Working:</span>
                      {calcSteps.map((s, idx) => (
                        <p key={idx}>{s}</p>
                      ))}
                      {calcResult && (
                        <p className="mt-2 text-center text-sm font-black text-emerald-800">
                          Final: <span className="bg-white px-2 py-0.5 rounded border border-emerald-200">{calcResult}</span>
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Chapter 2 Game: Organelle-Function drag and drop matcher */}
          {selectedChapterId === 2 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
              <div className="space-y-1 text-center max-w-xl mx-auto">
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest block">Activity 2.1</span>
                <h3 className="text-xl font-bold text-slate-900">{langMode === 'malay' ? 'Permainan Padanan Organel Sel KSSM' : 'Cell Organelle Function Matcher'}</h3>
                <p className="text-xs text-slate-500">
                  {langMode === 'malay'
                    ? 'Ketik nama organel di sebelah kiri, kemudian ketik padanan tugas fungsinya yang betul di sebelah kanan!'
                    : 'Click an organelle on the left column, then bind it to its correct physiological function description on the right.'}
                </p>
              </div>

              {/* Matching board */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {/* Organelle names */}
                <div className="space-y-2">
                  <span className="font-bold text-slate-800 text-xs block text-center mb-1">Organelle Structure</span>
                  {cellOrganelles.map((org) => {
                    const isSolved = matchedOrganelleIds.includes(org.id);
                    const isSelected = selectedOrganelleId === org.id;
                    
                    return (
                      <button
                        key={org.id}
                        disabled={isSolved}
                        onClick={() => setSelectedOrganelleId(org.id)}
                        className={`w-full p-3 rounded-xl border text-left transition-all flex items-center justify-between text-xs font-bold ${
                          isSolved 
                            ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                            : isSelected
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-800 ring-2 ring-emerald-500'
                              : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        <span>{t(org.name)}</span>
                        {isSolved && <span className="text-[9px] text-emerald-600 font-bold">MATCHED ✓</span>}
                      </button>
                    );
                  })}
                </div>

                {/* Shuffled/ordered definitions */}
                <div className="space-y-2">
                  <span className="font-bold text-slate-800 text-xs block text-center mb-1">Metabolic Function</span>
                  {[
                    { id: 'o4', text: { en: 'Site of protein synthesis.', ms: 'Tapak utama sintesis rantaian protein sel.' } },
                    { id: 'o1', text: { en: 'Generates cellular energy in the form of ATP molecules.', ms: 'Paling penting untuk respirasi sel dan menjana tenaga ATP.' } },
                    { id: 'o3', text: { en: 'Contains powerful hydrolytic enzymes to digest waste.', ms: 'Mencerna bakteria, sisa sel ataupun organel yang rosak.' } },
                    { id: 'o2', text: { en: 'Carries out photosynthesis absorbing solar radiations.', ms: 'Menjalankan aktiviti fotosintesis tumbuhan.' } },
                    { id: 'o6', text: { en: 'Modifies and packages proteins into secretory vesicles.', ms: 'Mengubah suai, mengasing, dan membungkus glikoprotein.' } },
                    { id: 'o5', text: { en: 'Rough endoplasmic reticulum involved in protein transport.', ms: 'Mengangkut rantaian protein yang disintesis oleh ribosom.' } }
                  ].map((def) => {
                    const isSolved = matchedOrganelleIds.includes(def.id);
                    
                    return (
                      <button
                        key={def.id}
                        disabled={isSolved}
                        onClick={() => handleMatchOrganelle(def.id)}
                        className={`w-full p-3 rounded-xl border text-left transition-all text-xs leading-normal ${
                          isSolved
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-600 cursor-not-allowed opacity-60'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-500 hover:bg-emerald-50/10'
                        }`}
                      >
                        {t(def.text)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Match Feedback status */}
              <div className="p-4 bg-emerald-50 text-emerald-800 border-l-4 border-emerald-500 rounded text-xs flex justify-between items-center">
                <span><strong>Status:</strong> {organelleFeedback}</span>
                <span className="bg-emerald-100 text-emerald-950 px-3 py-1 rounded-full font-black">Score: {matchingScore}</span>
              </div>

              {/* Matching finished */}
              {matchedOrganelleIds.length === cellOrganelles.length && (
                <div className="text-center">
                  <p className="text-emerald-700 font-bold text-sm mb-2">🎉 Syabas! You successfully identified all SPM cell organelle structures.</p>
                  <button
                    onClick={() => {
                      setMatchedOrganelleIds([]);
                      setSelectedOrganelleId(null);
                      setMatchingScore(0);
                      setOrganelleFeedback('Select an organelle, then click its matching function!');
                    }}
                    className="px-4 py-2 bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-bold rounded cursor-pointer"
                  >
                    Reset Matching Game
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Chapter 3 Game: Osmotic Tonicity Simulator */}
          {selectedChapterId === 3 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
              <div className="space-y-1 text-center max-w-xl mx-auto">
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest block">Activity 3.1</span>
                <h3 className="text-xl font-bold text-slate-900">{langMode === 'malay' ? 'Simulator Osmosis Merentasi Sel' : 'Osmotic Tonicity Micro-Simulator'}</h3>
                <p className="text-xs text-slate-500">
                  {langMode === 'malay'
                    ? 'Pilih jenis sel dan larutan penyejuk tular tona untuk mensimulasikan kesan osmosis pasif sasar makmal.'
                    : 'Select cell model structure type and corresponding solution toxicity parameters to prompt real-time passive osmosis animations.'}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Configuration Controls */}
                <div className="space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <div>
                    <span className="text-xs font-bold text-slate-700 block mb-2">{langMode === 'malay' ? '1. Jenis Sel Model:' : '1. Select Cell Structure:'}</span>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <button
                        onClick={() => setSimCellType('animal')}
                        className={`py-2 px-3 rounded font-bold transition-all border ${
                          simCellType === 'animal'
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white text-slate-700 border-slate-300'
                        }`}
                      >
                        {langMode === 'malay' ? 'Haiwan (Merah)' : 'Animal Cell (RBC)'}
                      </button>
                      <button
                        onClick={() => setSimCellType('plant')}
                        className={`py-2 px-3 rounded font-bold transition-all border ${
                          simCellType === 'plant'
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white text-slate-700 border-slate-300'
                        }`}
                      >
                        {langMode === 'malay' ? 'Tumbuhan (Kentang)' : 'Plant Cell'}
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-bold text-slate-700 block mb-2">{langMode === 'malay' ? '2. Kepekatan Larutan Luar:' : '2. External Fluid Environment:'}</span>
                    <div className="space-y-2 text-xs">
                      {[
                        { key: 'hypotonic', label: { en: 'Hypotonic (Distilled Water)', ms: 'Hipotonik (Air Suling)' }, color: 'hover:border-blue-500' },
                        { key: 'isotonic', label: { en: 'Isotonic (0.9% Salt Solutions)', ms: 'Isotonik (0.9% Larutan Garam)' }, color: 'hover:border-slate-500' },
                        { key: 'hypertonic', label: { en: 'Hypertonic (5.0% Salt Solutions)', ms: 'Hipertonik (5% Larutan Garam)' }, color: 'hover:border-rose-500' }
                      ].map((sol) => (
                        <button
                          key={sol.key}
                          onClick={() => setSimSolution(sol.key as any)}
                          className={`w-full py-2 px-3 rounded text-left font-semibold transition-all border block ${
                            simSolution === sol.key
                              ? 'bg-slate-900 text-white border-slate-900'
                              : `bg-white text-slate-700 border-slate-300 ${sol.color}`
                          }`}
                        >
                          {t(sol.label)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Interactive Simulated Preview */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="bg-slate-950 p-6 rounded-xl text-white text-xs border border-slate-800 flex flex-col items-center justify-center min-h-[220px] relative overflow-hidden">
                    <span className="absolute left-3 top-3 text-[10px] font-mono select-none tracking-wider text-slate-400">
                      LIVE SIMULATION VIEWPORT
                    </span>

                    {/* Render animal cell states */}
                    {simCellType === 'animal' && (
                      <div className="space-y-4 text-center">
                        {simSolution === 'hypotonic' && (
                          <div className="space-y-3 flex flex-col items-center animate-pulse">
                            {/* Hemolysed/burst cell drawing */}
                            <div className="w-24 h-24 rounded-full border-4 border-dashed border-red-500 bg-red-800/40 relative flex items-center justify-center">
                              <span className="text-[10px] font-bold text-red-300">LYSED (BURST)</span>
                            </div>
                            <span className="font-mono text-red-400">Hemolysis occured! Cell bursts due to incoming water potential.</span>
                          </div>
                        )}
                        {simSolution === 'isotonic' && (
                          <div className="space-y-3 flex flex-col items-center">
                            {/* Standard biconcave animal disc cell */}
                            <div className="w-24 h-24 rounded-full border-4 border-red-600 bg-red-500 shadow-lg relative flex items-center justify-center transition-all">
                              <div className="w-12 h-12 rounded-full border-2 border-red-700 bg-red-600" />
                            </div>
                            <span className="font-mono text-slate-300">Biconcave Disc Normal. Normal gas exchange.</span>
                          </div>
                        )}
                        {simSolution === 'hypertonic' && (
                          <div className="space-y-3 flex flex-col items-center">
                            {/* Crenated cell drawing */}
                            <div className="w-20 h-20 bg-red-950 border-4 border-red-700 rounded-lg relative flex items-center justify-center shadow-lg transform rotate-45 scale-90">
                              <span className="text-[9px] font-bold text-red-400 transform -rotate-45">CRENATED</span>
                            </div>
                            <span className="font-mono text-amber-400">Crenation occured. Cell shrivels as water diffuses out.</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Render plant cell states */}
                    {simCellType === 'plant' && (
                      <div className="space-y-4 text-center w-full">
                        {simSolution === 'hypotonic' && (
                          <div className="space-y-3 flex flex-col items-center">
                            {/* Rigid swollen cell */}
                            <div className="w-28 h-20 border-4 border-green-600 bg-green-950/40 rounded-sm relative flex items-center justify-center">
                              <div className="w-[88%] h-[88%] border-2 border-green-400 bg-green-500/30 rounded flex items-center justify-center">
                                <span className="text-[10px] text-green-300 font-bold">TURGID (SEGAH)</span>
                              </div>
                            </div>
                            <span className="font-mono text-green-400">Turgor pressure builds. Starch cells become highly turgid.</span>
                          </div>
                        )}
                        {simSolution === 'isotonic' && (
                          <div className="space-y-3 flex flex-col items-center">
                            {/* Flaccid normal cell */}
                            <div className="w-24 h-20 border-4 border-green-700 bg-green-950/20 rounded-sm relative flex items-center justify-center">
                              <div className="w-[75%] h-[75%] border border-green-500 bg-green-500/10 rounded flex items-center justify-center">
                                <span className="text-[10px] text-slate-400">FLACCID (LEMBIK)</span>
                              </div>
                            </div>
                            <span className="font-mono text-slate-300">No net flow of water. Leaves flaccid state.</span>
                          </div>
                        )}
                        {simSolution === 'hypertonic' && (
                          <div className="space-y-3 flex flex-col items-center">
                            {/* Plasmolysed cell drawing */}
                            <div className="w-24 h-20 border-4 border-green-700 bg-green-950/10 rounded-sm relative flex items-center justify-center">
                              {/* Shrunk protoplast far from wall */}
                              <div className="w-[40%] h-[40%] border-2 border-orange-500 bg-yellow-500/20 rounded-full flex items-center justify-center animate-pulse">
                                <span className="text-[8px] text-orange-400 font-extrabold">PLASMOLYSED</span>
                              </div>
                            </div>
                            <span className="font-mono text-orange-400">Plasmolysis! Protoplast shrinks and detaches from cell wall.</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Summary Notes of the Simulated State */}
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-2">
                    <span className="font-bold text-slate-800 block">KSSM Mechanical Process:</span>
                    <p className="text-slate-600 leading-normal">
                      {simCellType === 'animal' && simSolution === 'hypotonic' && (langMode === 'malay' ? 'Darah merah diletak dalam air suling. Kelajuan air merembes masuk jauh melebihi kadar keluar. Sel akan membengkak lalu lisis.' : 'A red blood cell placed in distilled water absorbs water fast. Lacking a cell wall, its plasma membrane cannot withstand the turgor pressure, leading to Hemolysis.')}
                      {simCellType === 'animal' && simSolution === 'isotonic' && (langMode === 'malay' ? 'Darah merah diletak dalam gumpalan 0.9% NaCl. Air merembes masuk dan keluar pada kadar malar yang seimbang.' : 'The biconcave red blood corpuscle maintains an equilibrium as the rate of inward osmosis equals the outward water movement.')}
                      {simCellType === 'animal' && simSolution === 'hypertonic' && (langMode === 'malay' ? 'Darah diletakkan di dalam air garam 5%. Air tersimbah keluar menyebabkan darah mengecut lantas mengalami krenasi.' : 'Placed in heavily salty fluid, water exits the cytoplasm into the medium, turning the animal cell wrinkled—a process called Crenation.')}
                      
                      {simCellType === 'plant' && simSolution === 'hypotonic' && (langMode === 'malay' ? 'Tumbuhan diletakkan di dalam air suling. Air masuk memenuhi vakuol kentang membina tekanan segah ke dinding selulosa yang tegar tanpa pecah.' : 'Plant cell vacuoles fill with incoming water, pressing the protoplast against the rugged cellulose wall. The cell swells and becomes turgid, strengthening the stems.')}
                      {simCellType === 'plant' && simSolution === 'isotonic' && (langMode === 'malay' ? 'Sel diletakkan di larutan isotonik sap sel tumbuhan. Sel mengekalkan bentuk biasa tetapi dalam fasa lembik (flaccid).' : 'Water potential inside and outside matches. No net pressure variation occurs, keeping the plant tissues flaccid.')}
                      {simCellType === 'plant' && simSolution === 'hypertonic' && (langMode === 'malay' ? 'Sel ubi diletak di larutan garam concentrated. Air tumpah keluar dari vakuol mengakibatkan plasmolisis berlaku.' : 'Under highly hypertonic conditions, water diffuses out of the vacuole. The vacuole shrinks, causing the plasma membrane to withdraw away from the cell wall—called Plasmolysis.')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      )}

      {/* 4. PRACTICE QUESTIONS */}
      {activeTab === 'quiz' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
          {!quizFinished ? (
            <div className="space-y-6">
              
              {/* Question Header */}
              <div className="flex justify-between items-center text-xs">
                <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-semibold">
                  {langMode === 'malay' ? 'Soalan' : 'Question'} {currentQuestionIndex + 1} / {activeChapter.questions.length}
                </span>
                <span className="text-slate-500">
                  {langMode === 'malay' ? 'Markah Semasa:' : 'Current score:'} <strong className="text-emerald-600 text-sm">{score}</strong>
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-600 h-1.5 rounded-full transition-all duration-300" 
                  style={{ width: `${((currentQuestionIndex + 1) / activeChapter.questions.length) * 100}%` }}
                />
              </div>

              {/* Question Text */}
              <div className="text-slate-900 font-bold text-base md:text-lg leading-relaxed">
                {activeChapter.questions[currentQuestionIndex] ? renderDLP(activeChapter.questions[currentQuestionIndex].question) : ""}
              </div>

              {/* Options Grid */}
              <div className="grid grid-cols-1 gap-3">
                {activeChapter.questions[currentQuestionIndex]?.options.map((option) => {
                  const isSelected = selectedAnswer === option.key;
                  const isCorrect = option.key === activeChapter.questions[currentQuestionIndex].correctAnswer;
                  
                  let btnStyle = 'border-slate-200 hover:bg-slate-50 text-slate-800';
                  if (selectedAnswer !== null) {
                    if (isSelected) {
                      btnStyle = isCorrect 
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800 ring-1 ring-emerald-500' 
                        : 'bg-rose-50 border-rose-500 text-rose-800 ring-1 ring-rose-500';
                    } else if (isCorrect) {
                      btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-800';
                    } else {
                      btnStyle = 'opacity-55 border-slate-100 text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={option.key}
                      disabled={selectedAnswer !== null}
                      onClick={() => handleAnswerClick(option.key)}
                      className={`w-full p-4 text-left border rounded-xl text-sm transition-all flex items-start gap-3 cursor-pointer ${btnStyle}`}
                    >
                      <span className="w-6 h-6 bg-slate-100 text-slate-700 font-bold rounded-md inline-flex items-center justify-center shrink-0 border border-slate-200">
                        {option.key}
                      </span>
                      <div className="flex-1 md:pt-0.5">
                        {renderDLP(option.text)}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Action row (Hint, Explanation, Next) */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowHint(!showHint)}
                    className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer"
                  >
                    {showHint ? (langMode === 'malay' ? 'Sembunyikan Pembayang' : 'Hide Hint') : (langMode === 'malay' ? 'Tunjukkan Pembayang' : 'Show Hint')}
                  </button>
                  {selectedAnswer !== null && (
                    <button
                      onClick={() => setShowSolution(!showSolution)}
                      className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer"
                    >
                      {showSolution ? (langMode === 'malay' ? 'Sembunyikan Jawapan' : 'Hide Solution') : (langMode === 'malay' ? 'Tunjukkan Jawapan' : 'Show Solution')}
                    </button>
                  )}
                </div>

                {selectedAnswer !== null && (
                  <button
                    onClick={handleNextQuestion}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-semibold px-5 py-2 rounded-lg text-xs tracking-wide transition-all cursor-pointer flex items-center gap-1"
                  >
                    {currentQuestionIndex === activeChapter.questions.length - 1 
                      ? (langMode === 'malay' ? 'Selesai Latihan' : 'Finish Quiz') 
                      : (langMode === 'malay' ? 'Soalan Seterusnya' : 'Next Question')}
                    <ArrowRight size={14} />
                  </button>
                )}
              </div>

              {/* Hint output */}
              {showHint && activeChapter.questions[currentQuestionIndex] && (
                <div className="bg-amber-50 text-amber-950 border border-amber-200 p-4 rounded-xl text-xs space-y-1">
                  <span className="font-bold block text-amber-800">💡 {langMode === 'malay' ? 'Pembayang Ringkas:' : 'Helpful Prompt Hint:'}</span>
                  <p className="leading-relaxed">{renderDLP(activeChapter.questions[currentQuestionIndex].hint)}</p>
                </div>
              )}

              {/* Solution explanation */}
              {showSolution && selectedAnswer !== null && activeChapter.questions[currentQuestionIndex] && (
                <div className="bg-emerald-50 text-emerald-950 border border-emerald-200 p-4 rounded-xl text-xs space-y-1">
                  <span className="font-bold block text-emerald-800">✓ {langMode === 'malay' ? 'Sebab & Kesimpulan Jawapan KSSM:' : 'Full SPM Explanatory Solution:'}</span>
                  <p className="leading-relaxed">{renderDLP(activeChapter.questions[currentQuestionIndex].solution)}</p>
                </div>
              )}

            </div>
          ) : (
            /* Finished quiz view */
            <div className="text-center py-10 space-y-6 max-w-md mx-auto">
              <div className="inline-flex justify-center items-center w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full">
                <Award size={48} />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-slate-900">
                  {langMode === 'malay' ? 'Tahniah! Latihan Selesai.' : 'Congratulations! Quiz Completed.'}
                </h3>
                <p className="text-xs text-slate-500">
                  {langMode === 'malay'
                    ? `Anda telah menjawab semua soalan Bab ${activeChapter.id}!`
                    : `You finished all the practice questions on Chapter ${activeChapter.id}!`}
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 tracking-tight">
                <span className="text-slate-400 text-xs font-semibold block uppercase">
                  {langMode === 'malay' ? 'Skor Akhir' : 'Final Score'}
                </span>
                <span className="text-4xl font-black text-slate-900 block mt-1">
                  {score} / {activeChapter.questions.length}
                </span>
                <span className="text-xs font-medium text-emerald-600 block mt-2">
                  ({Math.round((score / activeChapter.questions.length) * 100)}% {langMode === 'malay' ? 'Kefahaman Syabas!' : 'Accuracy Rate'})
                </span>
              </div>

              <button
                onClick={() => {
                  setCurrentQuestionIndex(0);
                  setSelectedAnswer(null);
                  setShowHint(false);
                  setShowSolution(false);
                  setScore(0);
                  setQuizFinished(false);
                  setAnswersHistory({});
                }}
                className="bg-emerald-600 text-white hover:bg-emerald-700 font-semibold px-6 py-2.5 rounded-lg text-sm transition-all shadow-sm cursor-pointer"
              >
                {langMode === 'malay' ? 'Mula Semula Latihan' : 'Retake Practice Quiz'}
              </button>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
