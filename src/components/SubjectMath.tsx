/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { mathChapters } from '../data/mathData';
import { LanguageMode } from '../types';
import { 
  Calculator, 
  TrendingUp, 
  ClipboardCheck, 
  HelpCircle, 
  ArrowRight, 
  Award,
  CheckCircle,
  BookMarked,
  Sparkles,
  RotateCcw,
  Activity,
  Layers,
  ChevronRight
} from 'lucide-react';

interface SubjectMathProps {
  langMode: LanguageMode;
}

export default function SubjectMath({ langMode }: SubjectMathProps) {
  const [selectedChapterId, setSelectedChapterId] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'notes' | 'activity' | 'quiz'>('notes');
  
  const activeChapter = useMemo(() => {
    return mathChapters.find(ch => ch.id === selectedChapterId) || mathChapters[0];
  }, [selectedChapterId]);

  // Quiz state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [answersHistory, setAnswersHistory] = useState<{ [key: number]: boolean }>({});

  // Chapter 1 Solver State
  const [coeffA, setCoeffA] = useState<string>('1');
  const [coeffB, setCoeffB] = useState<string>('-4');
  const [coeffC, setCoeffC] = useState<string>('3');

  // Chapter 2 Number Base State
  const [inputNum, setInputNum] = useState<string>('23');
  const [inputBase, setInputBase] = useState<'10' | '2' | '8'>('10');
  const [base2Res, setBase2Res] = useState<string>('10111');
  const [base8Res, setBase8Res] = useState<string>('27');
  const [base10Res, setBase10Res] = useState<string>('23');
  const [baseExpansionSteps, setBaseExpansionSteps] = useState<string[]>([]);

  // Chapter 3 Venn Diagram Shading State
  const [vennMode, setVennMode] = useState<'intersection' | 'union' | 'onlyA' | 'onlyB' | 'complement'>('intersection');
  const [shadedGameScore, setShadedGameScore] = useState<number>(0);
  const [gameFeedback, setGameFeedback] = useState<string>('Shade the correct region for: A ∩ B (Click of elements inside!)');

  // Bilingual text helper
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

  // Live Quadratic Equation calculations (Chapter 1)
  const xAnalysis = useMemo(() => {
    const a = parseFloat(coeffA);
    const b = parseFloat(coeffB);
    const c = parseFloat(coeffC);

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
      return {
        valid: false,
        error: langMode === 'malay' ? 'Sila masukkan pekali pemalar a, b, dan c yang sah.' : 'Please enter valid numbers for coefficients a, b, and c.',
      };
    }

    if (a === 0) {
      return {
        valid: false,
        error: langMode === 'malay' ? 'Pekali "a" tidak boleh sifar (a ≠ 0) untuk fungsi kuadratik!' : 'Coefficient "a" cannot be zero (a ≠ 0) for a quadratic function!',
      };
    }

    const axisX = -b / (2 * a);
    const vertexY = (a * axisX * axisX) + (b * axisX) + c;
    const roundedAxisX = Math.round(axisX * 100) / 100;
    const roundedVertexY = Math.round(vertexY * 100) / 100;
    const disc = (b * b) - (4 * a * c);
    let rootsDescription = '';
    let root1: number | null = null;
    let root2: number | null = null;
    const steps: string[] = [];

    const stepSymmetryEn = `Step 1: Compute Axis of Symmetry:\nx = -b / 2a\nx = -(${b}) / (2 × ${a})\nx = ${roundedAxisX}`;
    const stepSymmetryMs = `Langkah 1: Hitung Paksi Simetri:\nx = -b / 2a\nx = -(${b}) / (2 × ${a})\nx = ${roundedAxisX}`;
    steps.push(langMode === 'malay' ? stepSymmetryMs : stepSymmetryEn);

    const stepVertexEn = `Step 2: Calculate turning point coordinates (Vertex).\nSubstitute x = ${roundedAxisX} into f(x):\nf(${roundedAxisX}) = ${a}(${roundedAxisX})² + (${b})(${roundedAxisX}) + ${c}\ny = ${roundedVertexY}\nVertex coordinate: (${roundedAxisX}, ${roundedVertexY})`;
    const stepVertexMs = `Langkah 2: Hitung titik pusingan (Bucu).\nGantikan x = ${roundedAxisX} ke dalam f(x):\nf(${roundedAxisX}) = ${a}(${roundedAxisX})² + (${b})(${roundedAxisX}) + ${c}\ny = ${roundedVertexY}\nKoordinat bucu: (${roundedAxisX}, ${roundedVertexY})`;
    steps.push(langMode === 'malay' ? stepVertexMs : stepVertexEn);

    const stepDiscEn = `Step 3: Analyze Roots Discriminant (b² - 4ac):\nDiscriminant = (${b})² - 4(${a})(${c}) = ${disc}`;
    const stepDiscMs = `Langkah 3: Analisis Diskriminan Punca (b² - 4ac):\nDiskriminan = (${b})² - 4(${a})(${c}) = ${disc}`;
    steps.push(langMode === 'malay' ? stepDiscMs : stepDiscEn);

    if (disc > 0) {
      rootsDescription = langMode === 'malay' ? 'Mempunyai dua punca nyata yang berbeza.' : 'Has two distinct real roots (intersects x-axis twice).';
      root1 = (-b + Math.sqrt(disc)) / (2 * a);
      root2 = (-b - Math.sqrt(disc)) / (2 * a);
      
      const roundedR1 = Math.round(root1 * 100) / 100;
      const roundedR2 = Math.round(root2 * 100) / 100;

      const stepRootsEn = `Step 4: Use quadratic formula to solve for roots:\nx = [-b ± √(b² - 4ac)] / 2a\nx = [ -(${b}) ± √(${disc}) ] / (2 × ${a})\nx₁ = ${roundedR1}\nx₂ = ${roundedR2}`;
      const stepRootsMs = `Langkah 4: Guna formula kuadratik untuk mencari punca-punca:\nx = [-b ± √(b² - 4ac)] / 2a\nx = [ -(${b}) ± √(${disc}) ] / (2 × ${a})\nx₁ = ${roundedR1}\nx₂ = ${roundedR2}`;
      steps.push(langMode === 'malay' ? stepRootsMs : stepRootsEn);
    } else if (disc === 0) {
      rootsDescription = langMode === 'malay' ? 'Mempunyai satu punca nyata yang sama.' : 'Has one repeated real root.';
      root1 = -b / (2 * a);
      const roundedR = Math.round(root1 * 100) / 100;

      const stepRootsEn = `Step 4: Use quadratic formula:\nx = -b / 2a = -(${b}) / (2 × ${a}) = ${roundedR}`;
      const stepRootsMs = `Langkah 4: Guna formula kuadratik:\nx = -b / 2a = -(${b}) / (2 × ${a}) = ${roundedR}`;
      steps.push(langMode === 'malay' ? stepRootsMs : stepRootsEn);
    } else {
      rootsDescription = langMode === 'malay' ? 'Tiada punca nyata (graf terapung).' : 'No real roots (graph floats above/below x-axis).';
      steps.push(langMode === 'malay' ? 'Tiada punca nyata kerana nilai diskriminan negatif.' : 'No real roots exist due to negative discriminant.');
    }

    const shape = a > 0 ? 'minimum' : 'maximum';
    
    return {
      valid: true,
      a, b, c,
      shape,
      axisX: roundedAxisX,
      vertexY: roundedVertexY,
      disc,
      rootsDescription,
      root1, root2,
      steps
    };
  }, [coeffA, coeffB, coeffC, langMode]);

  const svgCurvePath = useMemo(() => {
    if (!xAnalysis.valid || !xAnalysis.a) return '';
    const a = xAnalysis.a;
    const centerX = 150;
    const centerY = a > 0 ? 115 : 35;
    const widthFactor = 6 / Math.sqrt(Math.abs(a));
    const finalWidth = Math.max(20, Math.min(100, widthFactor * 10));

    if (a > 0) {
      return `M ${centerX - finalWidth} 25 Q ${centerX} ${centerY + 40} ${centerX + finalWidth} 25`;
    } else {
      return `M ${centerX - finalWidth} 125 Q ${centerX} ${centerY - 40} ${centerX + finalWidth} 125`;
    }
  }, [xAnalysis]);

  // Chapter 2: Run Number Base Calculations
  const handleConvertNumberBase = () => {
    let base10Value = 0;
    const valStr = inputNum.trim();
    if (!valStr) return;

    try {
      // 1. Convert input to base 10
      if (inputBase === '10') {
        base10Value = parseInt(valStr, 10);
        if (isNaN(base10Value)) throw new Error();
      } else if (inputBase === '2') {
        if (!/^[01]+$/.test(valStr)) {
          setBaseExpansionSteps([langMode === 'malay' ? 'Ralat: Nombor pangkalan 2 hanya boleh berisi digit "0" dan "1".' : 'Error: Base 2 numbers must contain only 0s and 1s.']);
          return;
        }
        base10Value = parseInt(valStr, 2);
      } else {
        if (!/^[0-7]+$/.test(valStr)) {
          setBaseExpansionSteps([langMode === 'malay' ? 'Ralat: Nombor pangkalan 8 hanya boleh berisi digit dari "0" hingga "7".' : 'Error: Base 8 numbers must contain only digits from 0 to 7.']);
          return;
        }
        base10Value = parseInt(valStr, 8);
      }

      if (isNaN(base10Value) || base10Value < 0) {
        throw new Error();
      }

      // Convert from Base 10 to all bases
      setBase10Res(base10Value.toString(10));
      setBase2Res(base10Value.toString(2));
      setBase8Res(base10Value.toString(8));

      // Generate Place Value Expansions log
      const logLines: string[] = [];
      if (inputBase === '2') {
        const chars = valStr.split('');
        const len = chars.length;
        const expr = chars.map((char, i) => `(${char} × 2^${len - 1 - i})`).join(' + ');
        const details = chars.map((char, i) => {
          const power = len - 1 - i;
          const value = parseInt(char) * Math.pow(2, power);
          return `${char} × ${Math.pow(2, power)} = ${value}`;
        }).join('\n');
        
        logLines.push(
          langMode === 'malay' 
            ? `Langkah 1: Kembangkan nilai kedudukan pangkalan 2:\n${valStr}₂ = ${expr}`
            : `Step 1: Expand base 2 place values:\n${valStr}₂ = ${expr}`,
          `Evaluation:\n${details}`,
          `Summing up: ${base10Value}₁₀`
        );
      } else if (inputBase === '8') {
        const chars = valStr.split('');
        const len = chars.length;
        const expr = chars.map((char, i) => `(${char} × 8^${len - 1 - i})`).join(' + ');
        const details = chars.map((char, i) => {
          const power = len - 1 - i;
          const value = parseInt(char) * Math.pow(8, power);
          return `${char} × ${Math.pow(8, power)} = ${value}`;
        }).join('\n');

        logLines.push(
          langMode === 'malay'
            ? `Langkah 1: Kembangkan nilai pangkalan 8:\n${valStr}₈ = ${expr}`
            : `Step 1: Expand base 8 place values:\n${valStr}₈ = ${expr}`,
          `Evaluation:\n${details}`,
          `Summing up: ${base10Value}₁₀`
        );
      } else {
        // Base 10 subdivisions to Base 2
        logLines.push(
          langMode === 'malay'
            ? `Penukaran ${base10Value}₁₀ kepada pangkalan lain menggunakan kaedah pembahagian berulang baki.`
            : `Converting ${base10Value}₁₀ to other bases via continuous remainder subdivisions:`,
          `Base 2: ${base10Value}₁₀ = ${base10Value.toString(2)}₂`,
          `Base 8: ${base10Value}₁₀ = ${base10Value.toString(8)}₈`
        );
      }

      setBaseExpansionSteps(logLines);

    } catch (e) {
      setBaseExpansionSteps([langMode === 'malay' ? 'Sila masukkan integer positif yang sah.' : 'Please enter a valid positive integer.']);
    }
  };

  // Chapter 3: Handle Venn Interactivity
  const handleVennRegionClick = (region: string) => {
    let promptCorrect = false;
    if (vennMode === 'intersection' && region === 'intersect') promptCorrect = true;
    if (vennMode === 'union') promptCorrect = true; // Everything is part of union
    if (vennMode === 'onlyA' && region === 'onlyA') promptCorrect = true;
    if (vennMode === 'onlyB' && region === 'onlyB') promptCorrect = true;
    if (vennMode === 'complement' && region === 'outer') promptCorrect = true;

    if (promptCorrect) {
      setShadedGameScore(shadedGameScore + 10);
      setGameFeedback(langMode === 'malay' ? 'Betul! Sebutan rantau yang sepadan.' : 'Perfect shading region Click! +10 score.');
    } else {
      setGameFeedback(langMode === 'malay' ? 'Salah padanan. Sila cuba pilih rantau yang lain!' : 'Incorrect shading bounds. Select another circle section!');
    }
  };

  // Quiz helper
  const handleAnswerClick = (optionKey: string) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(optionKey);
    const isCorrect = optionKey === activeChapter.questions[currentQuestionIndex].correctAnswer;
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
    
    // Reset specific interactive variables
    setCoeffA('1');
    setCoeffB('-4');
    setCoeffC('3');
    setInputNum('23');
    setInputBase('10');
    setBaseExpansionSteps([]);
    setVennMode('intersection');
    setShadedGameScore(0);
  };

  return (
    <div className="space-y-6">
      {/* Subject Header Card */}
      <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 transform translate-y-4 translate-x-4">
          <Layers size={200} />
        </div>
        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap gap-2">
            <span className="bg-indigo-700/80 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase">
              KSSM SPM Mathematics
            </span>
            <span className="bg-indigo-500 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase">
              Form 4 Core Syllabus
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight">
            {langMode === 'malay' ? 'Hab Kajian Matematik Tingkatan 4' : 'Form 4 Mathematics Study Hub'}
          </h2>
          <p className="text-indigo-100 max-w-2xl text-sm">
            {langMode === 'malay' 
              ? 'Terokai konsep kuadratik, matematik pertukaran asas nombor, serta teori gambar rajah Venn secara interaktif.' 
              : 'Explore quadratic functions, number bases conversions, and overlapping Venn set diagrams.'}
          </p>

          {/* Chapter Selector Navigation Pills */}
          <div className="pt-2 border-t border-indigo-500/40 mt-3">
            <div className="text-xs font-semibold text-indigo-100 mb-2">
              {langMode === 'malay' ? 'Pilih Bab Pembelajaran:' : 'Select Learning Chapter:'}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {mathChapters.map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => handleResetForNewChapter(ch.id)}
                  className={`px-3 py-2 text-left rounded-xl transition-all ${
                    selectedChapterId === ch.id
                      ? 'bg-white text-indigo-805 font-bold shadow-sm ring-1 ring-indigo-500 text-indigo-850'
                      : 'bg-indigo-700/50 text-white hover:bg-indigo-700 hover:text-indigo-50'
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
      <div className="bg-indigo-50 border border-indigo-200/50 rounded-xl p-5 space-y-1.5 font-sans">
        <div className="flex items-center gap-2 text-indigo-850 font-bold text-sm">
          <Sparkles className="text-indigo-600" size={16} />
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
              ? 'bg-indigo-50 text-indigo-700 border-b-2 border-indigo-600'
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
              ? 'bg-indigo-50 text-indigo-700 border-b-2 border-indigo-600'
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
              ? 'bg-indigo-50 text-indigo-700 border-b-2 border-indigo-600'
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
                <Calculator size={20} className="text-indigo-600" />
                <span>{langMode === 'malay' ? 'Doktrin & Pengenalan Bab' : 'Chapter Core Syllabus'}</span>
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {t(activeChapter.intro)}
              </p>
            </div>

            {/* Custom Notes Section depending on bab */}
            {selectedChapterId === 1 && (
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-4">
                <h4 className="font-bold text-slate-800 text-sm">1.1 {langMode === 'malay' ? 'Ungkapan Kuadratik & Graf Parabola' : 'Quadratic Expressions & Parabolic Graphs'}</h4>
                <p className="text-xs text-slate-605">
                  General form: ax² + bx + c = 0.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <span className="font-semibold text-slate-900">😊 a &gt; 0</span>
                    <p className="text-slate-500 mt-1">{langMode === 'malay' ? 'Graf berbentuk smiley (mempunyai titik minimum).' : 'Smiley U-shape layout with minimum vertex point.'}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <span className="font-semibold text-slate-900">☹️ a &lt; 0</span>
                    <p className="text-slate-500 mt-1">{langMode === 'malay' ? 'Graf berbentuk masam (mempunyai titik maksimum).' : 'Frown n-shape layout with maximum peak vertex.'}</p>
                  </div>
                </div>
              </div>
            )}

            {selectedChapterId === 2 && (
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-4">
                <h4 className="font-bold text-slate-800 text-sm">2.1 {langMode === 'malay' ? 'Pangkalan Nombor & Nilai Tempat' : 'Number Bases & Place Values'}</h4>
                <p className="text-slate-600 text-xs leading-relaxed">
                  {langMode === 'malay'
                    ? 'Asas nombor membenarkan kita mengira menggunakan gandaan pangkalan selain 10. Asas 2 (Binari) mengehadkan digit kepada 0 dan 1, manakala Asas 8 (Oktal) mengehadkan digit dari 0 hingga 7.'
                    : 'A number base defines numerical counts with digits up to 그-1. Base 2 (Binary) utilizes only 0s and 1s. Base 8 (Octal) restricts numbers to digits 0 through 7.'}
                </p>
                <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl font-mono text-center text-xs">
                  A = (d_n × Base^n) + ... + (d_0 × Base^0)
                </div>
              </div>
            )}

            {selectedChapterId === 3 && (
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-4">
                <h4 className="font-bold text-slate-800 text-sm">3.1 {langMode === 'malay' ? 'Teori Set KSSM & Simbol Kesatuan' : 'Operations on Sets & Venn Symbols'}</h4>
                <p className="text-xs text-slate-600 leading-normal mb-3">
                  Understand intersecting, union, and complement values in Venn systems:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono text-center">
                  <div className="p-3 bg-emerald-50 rounded border border-emerald-200">
                    <span className="font-bold text-emerald-800 block">A ∩ B</span>
                    <span className="text-[10px] text-slate-500 mt-1 block">Intersection (Persilangan)</span>
                  </div>
                  <div className="p-3 bg-indigo-50 rounded border border-indigo-200">
                    <span className="font-bold text-indigo-800 block">A ∪ B</span>
                    <span className="text-[10px] text-slate-500 mt-1 block">Union (Kesatuan)</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded border border-slate-200">
                    <span className="font-bold text-slate-800 block">A'</span>
                    <span className="text-[10px] text-slate-500 mt-1 block">Complement (Pelengkap)</span>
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
                <h4 className="text-indigo-800 font-bold text-base mb-4 flex items-center gap-2">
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
              <div className="bg-indigo-50/50 p-6 rounded-xl border border-indigo-100">
                <h4 className="text-indigo-800 font-bold text-base mb-3 flex items-center gap-2">
                  <Calculator size={18} />
                  {langMode === 'malay' ? 'Formula & Hubungan' : 'Key Formulas'}
                </h4>
                <div className="space-y-4 text-xs">
                  {activeChapter.formulas.map((f, idx) => (
                    <div key={idx} className="space-y-2">
                      <span className="font-bold text-slate-900 block">
                        {langMode === 'malay' ? f.title.ms : f.title.en}
                      </span>
                      <div className="p-3 bg-white font-mono text-center rounded border border-indigo-200 text-sm overflow-x-auto text-slate-800">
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
                    <span className="font-semibold text-indigo-700 block mt-1">
                      ★ {langMode === 'malay' ? ex.title.ms : ex.title.en}
                    </span>
                    <div className="bg-slate-50 p-3 rounded text-slate-700 leading-relaxed font-sans">
                      {langMode === 'malay' ? ex.problem.ms : ex.problem.en}
                    </div>
                    <div className="space-y-2 pl-2 border-l-2 border-indigo-200">
                      <span className="font-bold text-slate-800 block text-[11px]">{langMode === 'malay' ? 'Langkah Kerja:' : 'Working Steps:'}</span>
                      {ex.steps.map((st, sidx) => (
                        <p key={sidx} className="text-slate-600 text-[11px] whitespace-pre-line last:mb-0 mb-1.55">
                          {renderDLP(st)}
                        </p>
                      ))}
                    </div>
                    <div className="p-2 bg-indigo-100 text-indigo-805 text-indigo-900 rounded font-semibold text-center border border-indigo-200">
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
          
          {/* Chapter 1 Game: Quadratic Solver */}
          {selectedChapterId === 1 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Input Panel */}
                <div className="space-y-4">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest block">Activity 1.1</span>
                    <h3 className="text-lg font-bold text-slate-900">{langMode === 'malay' ? 'Kalkulator Ciri & Punca Kuadratik' : 'Analytical Quadratic Solver'}</h3>
                  </div>

                  {/* Math preview */}
                  <div className="bg-slate-900 text-white p-3.5 rounded-xl font-mono text-center text-sm shadow-inner">
                    f(x) = {coeffA}x² + ({coeffB})x + ({coeffC})
                  </div>

                  {/* Inputs */}
                  <div className="grid grid-cols-3 gap-2">
                    {['a', 'b', 'c'].map((letter, idx) => {
                      const val = idx === 0 ? coeffA : idx === 1 ? coeffB : coeffC;
                      const setVal = idx === 0 ? setCoeffA : idx === 1 ? setCoeffB : setCoeffC;
                      return (
                        <div key={letter} className="text-center font-mono">
                          <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">{letter}</label>
                          <input 
                            type="number" 
                            value={val}
                            onChange={(e) => setVal(e.target.value)}
                            className="w-full py-1 text-center border border-slate-300 rounded font-bold"
                          />
                        </div>
                      );
                    })}
                  </div>

                  {/* Root steps */}
                  {xAnalysis.valid && (
                    <div className="space-y-2 mt-4 max-h-48 overflow-y-auto pr-1">
                      {xAnalysis.steps.map((st, idx) => (
                        <div key={idx} className="p-2.5 bg-slate-50 border rounded text-[11px] leading-relaxed text-slate-600 font-sans whitespace-pre-line">
                          {st}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Plotter graph side */}
                {xAnalysis.valid && xAnalysis.a && (
                  <div className="bg-slate-50/20 border border-slate-150 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      <div className="p-2 bg-white border rounded">
                        <span className="text-slate-400 block">Shape</span>
                        <span className="font-bold text-slate-900 block mt-0.5">{xAnalysis.shape === 'minimum' ? 'Smile (Min)' : 'Frown (Max)'}</span>
                      </div>
                      <div className="p-2 bg-white border rounded">
                        <span className="text-slate-400 block">Symmetry Axis</span>
                        <span className="font-bold text-indigo-600 block mt-0.5">x = {xAnalysis.axisX}</span>
                      </div>
                    </div>

                    {/* SVG Curve */}
                    <div className="bg-white border rounded-xl p-2 relative">
                      <svg viewBox="0 0 300 150" className="w-full h-auto">
                        <line x1="15" y1="75" x2="285" y2="75" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3,3" />
                        <line x1="50" y1="10" x2="50" y2="140" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3,3" />
                        <path d={svgCurvePath} fill="none" stroke="#4f46e5" strokeWidth="2.5" />
                        <line x1="150" y1="15" x2="150" y2="135" stroke="#f43f5e" strokeWidth="1" strokeDasharray="4,2" />
                        <circle cx="150" cy={xAnalysis.shape === 'minimum' ? 115 : 35} r="4" fill="#f43f5e" />
                        <text x="155" y={xAnalysis.shape === 'minimum' ? 118 : 38} fill="#0f172a" fontSize="7" fontWeight="bold">
                          Vertex({xAnalysis.axisX}, {xAnalysis.vertexY})
                        </text>
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Chapter 2 Game: Number Bases Converter */}
          {selectedChapterId === 2 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
              <div className="text-center max-w-xl mx-auto space-y-0.5">
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest block">Activity 2.1</span>
                <h3 className="text-xl font-bold text-slate-900">{langMode === 'malay' ? 'Kalkulator Penukaran Asas Nombor' : 'Interactive Number Base Converter'}</h3>
                <p className="text-xs text-slate-500">
                  {langMode === 'malay'
                    ? 'Masukkan sebarang nombor, pilih pangkalan inputnya, dan tekan tukar untuk melihat hasil pengiraan gandaan tempat!'
                    : 'Input a number, choose its source base, and convert to see detailed digit weighting values.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                
                {/* Inputs card */}
                <div className="p-5 border border-slate-200 bg-slate-50/35 rounded-xl space-y-4 text-xs font-sans">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="font-extrabold text-slate-700 block mb-1">Enter Number Value:</label>
                      <input
                        type="text"
                        value={inputNum}
                        onChange={(e) => setInputNum(e.target.value)}
                        className="w-full px-3 py-2 border rounded bg-white text-slate-800 font-mono font-bold"
                        placeholder="e.g. 23"
                      />
                    </div>
                    <div>
                      <label className="font-extrabold text-slate-700 block mb-1">Source Base:</label>
                      <select
                        value={inputBase}
                        onChange={(e) => setInputBase(e.target.value as any)}
                        className="w-full px-2 py-2 border rounded bg-white text-slate-800 font-semibold"
                      >
                        <option value="10">Base 10 (Denary)</option>
                        <option value="2">Base 2 (Binary)</option>
                        <option value="8">Base 8 (Octal)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={handleConvertNumberBase}
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded font-bold cursor-pointer"
                  >
                    Solve Multi-Base Conversion
                  </button>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="bg-white p-2.5 rounded border">
                      <span className="text-[10px] text-slate-400 block">Base 10</span>
                      <span className="font-black text-slate-800 text-sm">{base10Res}</span>
                    </div>
                    <div className="bg-white p-2.5 rounded border overflow-x-auto">
                      <span className="text-[10px] text-slate-400 block col-span-3">Base 2</span>
                      <span className="font-black text-indigo-700 text-sm block whitespace-nowrap">{base2Res}</span>
                    </div>
                    <div className="bg-white p-2.5 rounded border">
                      <span className="text-[10px] text-slate-400 block animate-pulse">Base 8</span>
                      <span className="font-black text-emerald-700 text-sm block">{base8Res}</span>
                    </div>
                  </div>
                </div>

                {/* Steps visual display */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono tracking-widest font-black uppercase text-indigo-700 block">MATHEMATICAL VALUE STRUCTURE:</span>
                  {baseExpansionSteps.length > 0 ? (
                    <div className="space-y-2">
                      {baseExpansionSteps.map((line, idx) => (
                        <div key={idx} className="p-3 bg-indigo-50/40 border border-indigo-100 rounded text-xs leading-normal text-slate-700 whitespace-pre-line font-mono">
                          {line}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-slate-400 text-xs italic">Click "Solve" to calculate expansion steps.</p>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* Chapter 3 Game: Venn Diagrams Operations shading */}
          {selectedChapterId === 3 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
              <div className="text-center max-w-xl mx-auto space-y-0.5">
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest block">Activity 3.1</span>
                <h3 className="text-xl font-bold text-slate-900">Venn Diagram Set Operator</h3>
                <p className="text-xs text-slate-500">
                  {langMode === 'malay'
                    ? 'Pilih operasi set kuadran Venn di panel kiri. Kemudian perhatikan atau klik kawasan sepadan pada carta pencahayaan bulatan!'
                    : 'Choose Venn operand selectors below to see regions highlight. Play elements search by matching highlighted sections!'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 items-center">
                
                {/* Interactive controllers */}
                <div className="space-y-3 text-xs font-sans bg-slate-50 p-4 border border-slate-200 rounded-xl">
                  <span className="font-bold text-slate-800 block">1. Set Logic Operator:</span>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      { key: 'intersection', label: { en: 'Intersection: A ∩ B', ms: 'Persilangan: A ∩ B' } },
                      { key: 'union', label: { en: 'Union: A ∪ B', ms: 'Kesatuan: A ∪ B' } },
                      { key: 'onlyA', label: { en: 'Set A ONLY: (A - B)', ms: 'Set A Sahaja: (A - B)' } },
                      { key: 'onlyB', label: { en: 'Set B ONLY: (B - A)', ms: 'Set B Sahaja: (B - A)' } },
                      { key: 'complement', label: { en: 'Complement: (A ∪ B)\'', ms: 'Pelengkap: (A ∪ B)\'' } }
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        onClick={() => {
                          setVennMode(opt.key as any);
                          setGameFeedback(`Click of elements inside: ${opt.label.en}!`);
                        }}
                        className={`p-2.5 rounded border text-left font-semibold transition-all ${
                          vennMode === opt.key
                            ? 'bg-indigo-600 text-white border-indigo-650 shadow-sm'
                            : 'bg-white text-slate-705 border-slate-250 hover:bg-slate-50'
                        }`}
                      >
                        {t(opt.label)}
                      </button>
                    ))}
                  </div>

                  <div className="p-3 bg-white border border-slate-200 rounded text-center">
                    <span className="font-bold block text-slate-500 text-[10px] uppercase">MATCH SCORE:</span>
                    <span className="text-lg font-black text-indigo-705 block">{shadedGameScore}</span>
                  </div>
                </div>

                {/* SVG Venn Circles */}
                <div className="space-y-4">
                  <div className="bg-white border rounded-xl p-4 flex flex-col items-center justify-center relative shadow-sm">
                    <span className="absolute left-3 top-3 text-[9px] font-mono select-none tracking-widest text-slate-400">
                      VENN SYSTEMS SHADER
                    </span>

                    <svg viewBox="0 0 300 180" className="w-full max-w-[260px] h-auto">
                      {/* Outer boundary representing Universe set ξ */}
                      <rect 
                        x="5" y="5" width="290" height="170" 
                        fill={vennMode === 'complement' ? '#e0f2fe' : 'none'} 
                        stroke="#0f172a" strokeWidth="1.5" rx="4"
                        onClick={() => handleVennRegionClick('outer')}
                        className="cursor-pointer"
                      />
                      <text x="275" y="24" fill="#0f172a" fontSize="10" fontWeight="bold">ξ</text>

                      {/* Circle A */}
                      <circle 
                        cx="110" cy="90" r="50" 
                        fill={
                          vennMode === 'union' || vennMode === 'onlyA' 
                            ? '#818cf8' 
                            : 'none'
                        } 
                        fillOpacity="0.45"
                        stroke="#4f46e5" strokeWidth="2"
                        className="cursor-pointer"
                        onClick={() => handleVennRegionClick('onlyA')}
                      />
                      <text x="80" y="55" fill="#4f46e5" fontSize="10" fontWeight="bold">A</text>

                      {/* Circle B */}
                      <circle 
                        cx="180" cy="90" r="50" 
                        fill={
                          vennMode === 'union' || vennMode === 'onlyB' 
                            ? '#34d399' 
                            : 'none'
                        }
                        fillOpacity="0.45"
                        stroke="#059669" strokeWidth="2"
                        className="cursor-pointer"
                        onClick={() => handleVennRegionClick('onlyB')}
                      />
                      <text x="210" y="55" fill="#059669" fontSize="10" fontWeight="bold">B</text>

                      {/* Intersect region overlay */}
                      <path 
                        d="M 144.5 53.5 A 50 50 0 0 1 144.5 126.5 A 50 50 0 0 1 144.5 53.5 Z" 
                        fill={
                          vennMode === 'intersection' || vennMode === 'union'
                            ? '#a7f3d0' 
                            : 'none'
                        } 
                        fillOpacity="0.8"
                        stroke="#0f172a" strokeWidth="1"
                        className="cursor-pointer"
                        onClick={() => handleVennRegionClick('intersect')}
                      />

                      {/* Values labels */}
                      <text x="90" y="94" fill="#0f172a" fontSize="9" fontWeight="bold">1</text>
                      <text x="146" y="94" fill="#0f172a" fontSize="9" fontWeight="bold">3</text>
                      <text x="195" y="94" fill="#0f172a" fontSize="9" fontWeight="bold">5</text>
                      <text x="250" y="145" fill="#0f172a" fontSize="9" fontWeight="bold">7</text>
                    </svg>
                  </div>

                  <p className="p-3 bg-indigo-50 border border-indigo-100 text-indigo-850 rounded text-xs text-center font-semibold">
                    {gameFeedback}
                  </p>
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
              
              <div className="flex justify-between items-center text-xs">
                <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-semibold">
                  {langMode === 'malay' ? 'Soalan' : 'Question'} {currentQuestionIndex + 1} / {activeChapter.questions.length}
                </span>
                <span className="text-slate-500">
                  {langMode === 'malay' ? 'Markah Semasa:' : 'Current score:'} <strong className="text-indigo-605 text-sm">{score}</strong>
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-indigo-600 h-1.5 rounded-full transition-all duration-300" 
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
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-800 ring-1 ring-indigo-500' 
                        : 'bg-rose-50 border-rose-500 text-rose-800 ring-1 ring-rose-500';
                    } else if (isCorrect) {
                      btnStyle = 'bg-indigo-50 border-indigo-500 text-indigo-800';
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
                      <span className="w-6 h-6 bg-slate-100 text-slate-705 font-bold rounded-md inline-flex items-center justify-center shrink-0 border border-slate-200">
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
                      {showSolution ? (langMode === 'malay' ? 'Sembunyikan Jalan Kerja' : 'Hide Solution') : (langMode === 'malay' ? 'Tunjukkan Jalan Kerja' : 'Show Solution')}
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
                <div className="bg-indigo-50 text-indigo-950 border border-indigo-200 p-4 rounded-xl text-xs space-y-1">
                  <span className="font-bold block text-indigo-805 text-indigo-800">✓ {langMode === 'malay' ? 'Sebab & Kesimpulan Jawapan KSSM:' : 'Full SPM Explanatory Solution:'}</span>
                  <p className="leading-relaxed">{renderDLP(activeChapter.questions[currentQuestionIndex].solution)}</p>
                </div>
              )}

            </div>
          ) : (
            /* Finished quiz view */
            <div className="text-center py-10 space-y-6 max-w-md mx-auto">
              <div className="inline-flex justify-center items-center w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full">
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
                <span className="text-xs font-medium text-indigo-600 block mt-2">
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
                className="bg-indigo-600 text-white hover:bg-indigo-700 font-semibold px-6 py-2.5 rounded-lg text-sm transition-all shadow-sm cursor-pointer"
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
