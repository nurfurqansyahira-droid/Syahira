/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { addMathChapters } from '../data/addMathData';
import { LanguageMode } from '../types';
import { 
  Calculator, 
  HelpCircle, 
  ClipboardCheck, 
  ArrowRight, 
  Award,
  CheckCircle,
  Hash,
  BookMarked,
  Sparkles,
  Layers,
  Activity,
  Maximize2
} from 'lucide-react';

interface SubjectAddMathProps {
  langMode: LanguageMode;
}

export default function SubjectAddMath({ langMode }: SubjectAddMathProps) {
  const [selectedChapterId, setSelectedChapterId] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'notes' | 'activity' | 'quiz'>('notes');
  
  const activeChapter = useMemo(() => {
    return addMathChapters.find(ch => ch.id === selectedChapterId) || addMathChapters[0];
  }, [selectedChapterId]);

  // Quiz state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [answersHistory, setAnswersHistory] = useState<{ [key: number]: boolean }>({});

  // Chapter 1: Composite Solver State
  const [coeffP, setCoeffP] = useState<string>('2');
  const [coeffQ, setCoeffQ] = useState<string>('3');
  const [coeffR, setCoeffR] = useState<string>('5');
  const [coeffS, setCoeffS] = useState<string>('-1');
  const [evalX, setEvalX] = useState<string>('2');

  // Chapter 2: Completing the Square State
  const [sqA, setSqA] = useState<string>('1');
  const [sqB, setSqB] = useState<string>('-6');
  const [sqC, setSqC] = useState<string>('5');

  // Chapter 3: Simultaneous Equation State
  const [simA1, setSimA1] = useState<string>('2');
  const [simB1, setSimB1] = useState<string>('1');
  const [simC1, setSimC1] = useState<string>('5');
  const [simA2, setSimA2] = useState<string>('1');
  const [simB2, setSimB2] = useState<string>('-1');
  const [simC2, setSimC2] = useState<string>('1');

  // DLP translator assistant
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

  // Chapter 1 calculations: Composite & Inverse
  const solveFuncs = useMemo(() => {
    const p = parseFloat(coeffP);
    const q = parseFloat(coeffQ);
    const r = parseFloat(coeffR);
    const s = parseFloat(coeffS);
    const k = parseFloat(evalX);

    if (isNaN(p) || isNaN(q) || isNaN(r) || isNaN(s) || isNaN(k)) {
      return {
        valid: false,
        error: langMode === 'malay' ? 'Sila masukkan pekali nombor yang sah.' : 'Please enter valid numbers for building functions.'
      };
    }

    if (p === 0 || r === 0) {
      return {
        valid: false,
        error: langMode === 'malay' ? 'Pekali pertama (p dan r) tidak boleh sifar!' : 'Coefficients p and r must not be zero!'
      };
    }

    const fgSlope = p * r;
    const fgConst = (p * s) + q;
    const gfSlope = r * p;
    const gfConst = (r * q) + s;

    const valGK = (r * k) + s;
    const valFGK = (p * valGK) + q;
    const valFK = (p * k) + q;
    const valGFK = (r * valFK) + s;

    const stepsFG = [
      `fg(x) = f(g(x))`,
      `f(${r}x + (${s})) = ${p}(${r}x + (${s})) + (${q})`,
      `= ${fgSlope}x + (${p * s}) + (${q})`,
      `fg(x) = ${fgSlope}x + (${fgConst})`
    ];

    const stepsInv = [
      `Let f⁻¹(x) = y ⇒ f(y) = x`,
      `${p}y + (${q}) = x`,
      `${p}y = x - (${q})`,
      `y = (x - (${q})) / ${p}`,
      `f⁻¹(x) = (x - (${q})) / ${p}`
    ];

    return {
      valid: true,
      fgSlope, fgConst,
      gfSlope, gfConst,
      valGK, valFGK,
      valFK, valGFK,
      stepsFG,
      stepsInv,
      invString: `f⁻¹(x) = (x - (${q})) / ${p}`
    };
  }, [coeffP, coeffQ, coeffR, coeffS, evalX, langMode]);

  // Chapter 2 calculations: Completing the square
  const squareAnalysis = useMemo(() => {
    const a = parseFloat(sqA);
    const b = parseFloat(sqB);
    const c = parseFloat(sqC);

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
      return {
        valid: false,
        error: langMode === 'malay' ? 'Masukkan nilai pekali a, b dan c yang sah.' : 'Enter valid coefficients a, b, and c.'
      };
    }

    if (a === 0) {
      return {
        valid: false,
        error: langMode === 'malay' ? 'Nilai a tidak boleh sifar!' : 'Coefficient a cannot be zero!'
      };
    }

    // Completing the square step formulation:
    // f(x) = a [ x^2 + (b/a)x + c/a ]
    // = a [ (x + b/2a)^2 - (b/2a)^2 + c/a ]
    // = a (x + b/2a)^2 + [ c - b^2/4a ]
    const valH = -b / (2 * a);
    const valK = c - ((b * b) / (4 * a));

    const roundedH = Math.round(valH * 100) / 100;
    const roundedK = Math.round(valK * 100) / 100;
    const bOver2a = b / (2 * a);
    const roundedB2a = Math.round(bOver2a * 100) / 100;

    const steps = [
      langMode === 'malay'
        ? `Langkah 1: Faktorkan pekali luar 'a' (${a}):\nf(x) = ${a} [ x² + (${b}/${a})x + (${c}/${a}) ]`
        : `Step 1: Factor out the leading coefficient 'a' (${a}):\nf(x) = ${a} [ x² + (${b}/${a})x + (${c}/${a}) ]`,
      langMode === 'malay'
        ? `Langkah 2: Tambah dan tolak gandaan (b/2a)² = (${roundedB2a})² di dalam kurungan:\nf(x) = ${a} [ (x + ${roundedB2a})² - (${roundedB2a})² + (${c / a}) ]`
        : `Step 2: Add and subtract term (b/2a)² = (${roundedB2a})² inside:\nf(x) = ${a} [ (x + ${roundedB2a})² - (${roundedB2a})² + (${c / a}) ]`,
      langMode === 'malay'
        ? `Langkah 3: Permudahkan pemalar hujung untuk mendapatkan koordinat ekstrem:\nf(x) = ${a}(x - ${roundedH})² + (${roundedK})`
        : `Step 3: Simplify constant terms to reach vertex coordinates:\nf(x) = ${a}(x - ${roundedH})² + (${roundedK})`
    ];

    const vertexCoord = `(${roundedH}, ${roundedK})`;
    const extType = a > 0 ? (langMode === 'malay' ? 'Titik Minimum' : 'Minimum Point') : (langMode === 'malay' ? 'Titik Maksimum' : 'Maximum Point');

    return {
      valid: true,
      h: roundedH,
      k: roundedK,
      steps,
      vertexCoord,
      extType,
      vertexExpr: `f(x) = ${a}(x - ${roundedH})² + (${roundedK})`
    };
  }, [sqA, sqB, sqC, langMode]);

  // Chapter 3 calculations: Simultaneous variables
  const simultaneousSolution = useMemo(() => {
    const a1 = parseFloat(simA1);
    const b1 = parseFloat(simB1);
    const c1 = parseFloat(simC1);
    const a2 = parseFloat(simA2);
    const b2 = parseFloat(simB2);
    const c2 = parseFloat(simC2);

    if (isNaN(a1) || isNaN(b1) || isNaN(c1) || isNaN(a2) || isNaN(b2) || isNaN(c2)) {
      return {
        valid: false,
        error: langMode === 'malay' ? 'Sila masukkan pemalar sah untuk sistem linear.' : 'Please enter valid digits for linear system parameters.'
      };
    }

    // Determinant D
    const det = (a1 * b2) - (b1 * a2);
    if (det === 0) {
      return {
        valid: false,
        error: langMode === 'malay' ? 'Tiada penyelesaian unik (Garis selari atau bertindih)!' : 'No unique solution exists (Lines are parallel)!'
      };
    }

    // Cramer Rule resolver:
    // x = (c1 b2 - b1 c2) / det
    // y = (a1 c2 - c1 a2) / det
    const xVal = ((c1 * b2) - (b1 * c2)) / det;
    const yVal = ((a1 * c2) - (c1 * a2)) / det;

    const rx = Math.round(xVal * 100) / 100;
    const ry = Math.round(yVal * 100) / 100;

    const elimSteps = [
      `Equation (1): ${a1}x + ${b1}y = ${c1}`,
      `Equation (2): ${a2}x + ${b2}y = ${c2}`,
      langMode === 'malay' 
        ? `Langkah: Cari determinasi silang = ${det}.\nHitung titik koordinat persilangan unique bagi sistem linear:`
        : `Step: Run Cramer determinism lookup = ${det}.\nCompute matching coordinates of intersections:`,
      `x = ${rx}`,
      `y = ${ry}`
    ];

    return {
      valid: true,
      x: rx,
      y: ry,
      steps: elimSteps
    };
  }, [simA1, simB1, simC1, simA2, simB2, simC2, langMode]);

  // Quiz interactive helpers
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

    // Reset calculators inputs
    setCoeffP('2');
    setCoeffQ('3');
    setCoeffR('5');
    setCoeffS('-1');
    setEvalX('2');
    setSqA('1');
    setSqB('-6');
    setSqC('5');
    setSimA1('2');
    setSimB1('1');
    setSimC1('5');
    setSimA2('1');
    setSimB2('-1');
    setSimC2('1');
  };

  return (
    <div className="space-y-6">
      {/* Subject Header Card */}
      <div className="bg-rose-600 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 transform translate-y-4 translate-x-4">
          <Maximize2 size={200} />
        </div>
        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap gap-2">
            <span className="bg-rose-700/80 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase">
              KSSM Additional Mathematics
            </span>
            <span className="bg-rose-500 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase">
              Form 4 Syllabus Focus
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight">
            {langMode === 'malay' ? 'Hab Matematik Tambahan Form 4' : 'Form 4 Additional Mathematics Hub'}
          </h2>
          <p className="text-rose-100 max-w-2xl text-sm">
            {langMode === 'malay' 
              ? 'Cabar batas matematik anda melalui latihan interaktif gubahan f(x), penyempurnaan kuasa dua, dan teknik matriks linear.' 
              : 'Master functions composition, completing the square vertex layouts, and linear simultaneous intersections.'}
          </p>

          {/* Chapters navigations bar */}
          <div className="pt-2 border-t border-rose-500/40 mt-3">
            <div className="text-xs font-semibold text-rose-100 mb-2">
              {langMode === 'malay' ? 'Pilih Topik Pembelajaran:' : 'Select Learning Chapter:'}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {addMathChapters.map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => handleResetForNewChapter(ch.id)}
                  className={`px-3 py-2 text-left rounded-xl transition-all ${
                    selectedChapterId === ch.id
                      ? 'bg-white text-rose-805 font-bold shadow-sm ring-1 ring-rose-500 text-rose-900'
                      : 'bg-rose-700/50 text-white hover:bg-rose-700 hover:text-rose-50'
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

      {/* Topics Info metadata banner */}
      <div className="bg-rose-50 border border-rose-200/40 rounded-xl p-5 space-y-1.5 font-sans">
        <div className="flex items-center gap-2 text-rose-805 font-bold text-sm text-rose-900">
          <Sparkles className="text-rose-600" size={16} />
          <span>{langMode === 'malay' ? 'Fokus Topik:' : 'Active Study Block:'} Bab {activeChapter.id} - {t(activeChapter.title)}</span>
        </div>
        <p className="text-slate-650 text-xs leading-relaxed">
          {t(activeChapter.subTitle)}
        </p>
      </div>

      {/* Tabs selectors */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-1">
        <button
          onClick={() => setActiveTab('notes')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all flex items-center gap-2 ${
            activeTab === 'notes'
              ? 'bg-rose-50 text-rose-700 border-b-2 border-rose-600'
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
              ? 'bg-rose-50 text-rose-700 border-b-2 border-rose-600'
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
              ? 'bg-rose-50 text-rose-700 border-b-2 border-rose-600'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <ClipboardCheck size={16} />
          {langMode === 'malay' ? 'Latihan Format SPM' : 'SPM Practice Questions'}
        </button>
      </div>

      {/* CORE TAB WORKSPACE */}

      {/* 1. STUDY NOTES */}
      {activeTab === 'notes' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
          {/* Main info Column - takes 2/3 space */}
          <div className="lg:col-span-2 space-y-6">
            
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-3">
              <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                <Calculator size={20} className="text-rose-600" />
                <span>{langMode === 'malay' ? 'Pengenalan Teori & Silibus' : 'Syllabus Introduction'}</span>
              </h3>
              <p className="text-slate-650 text-sm leading-relaxed">
                {t(activeChapter.intro)}
              </p>
            </div>

            {/* Sub-structures of notes per bab */}
            {selectedChapterId === 1 && (
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-4">
                <h4 className="font-extrabold text-slate-800 text-sm">1.1 {langMode === 'malay' ? 'Tatatanda & Jenis Pemetaan Hubungan' : 'Function Mapping & Object mapping'}</h4>
                <div className="p-4 bg-slate-50 border rounded-xl text-xs space-y-2">
                  <p className="text-slate-600">
                    {langMode === 'malay'
                      ? 'Sejenis hubungan khas di mana setiap satu objek x dikaitkan dengan tepat satu imej y. Hubungan satu-ke-satu dan banyak-ke-satu disifatkan sebagai fungsi.'
                      : 'A specific mapping relation where every starting object x points to exactly one final output image y.'}
                  </p>
                </div>
              </div>
            )}

            {selectedChapterId === 2 && (
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-4">
                <h4 className="font-extrabold text-slate-800 text-sm">2.1 {langMode === 'malay' ? 'Nilai Pembeza Layan & Sifat Punca' : 'Discriminant Sifat Punca'}</h4>
                <table className="w-full text-xs text-left border">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="p-2 border">{langMode === 'malay' ? 'Nilai b² - 4ac' : 'b² - 4ac Condition'}</th>
                      <th className="p-2 border">{langMode === 'malay' ? 'Sifat Jenis Punca' : 'Roots Characteristic'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-2 border font-mono">D &gt; 0</td>
                      <td className="p-2 border">{langMode === 'malay' ? '2 punca nyata berbeza' : '2 real distinct roots'}</td>
                    </tr>
                    <tr>
                      <td className="p-2 border font-mono">D = 0</td>
                      <td className="p-2 border">{langMode === 'malay' ? '2 punca nyata yang sama' : '2 real equal repeated roots'}</td>
                    </tr>
                    <tr>
                      <td className="p-2 border font-mono">D &lt; 0</td>
                      <td className="p-2 border">{langMode === 'malay' ? 'Tiada punca nyata' : 'No real roots'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {selectedChapterId === 3 && (
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-4">
                <h4 className="font-extrabold text-slate-800 text-sm">3.1 {langMode === 'malay' ? 'Sistem Persamaan Serentak' : 'Simultaneous Linear Equations Systems'}</h4>
                <p className="text-slate-605 text-xs inline-block">
                  {langMode === 'malay'
                    ? 'Satu set persamaan yang mengandungi sekurang-kurangnya dua pemboleh ubah tidak diketahui. Kita boleh selesaikan mencari titik silang koordinat menggunakan kaedah Penghapusan, Penggantian, atau peraturan Matriks.'
                    : 'A system involving 2 or more variables matching multiple equations simultaneously. Intersection coordinates can be pinpointed via elimination or substitutions.'}
                </p>
              </div>
            )}

          </div>

          {/* Sidebar Column: Definitions, Formulas, Examples */}
          <div className="space-y-6">
            
            {/* Definitions */}
            {activeChapter.definitions.length > 0 && (
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                <h4 className="text-rose-800 font-bold text-base mb-4 flex items-center gap-2">
                  <HelpCircle size={18} />
                  {langMode === 'malay' ? 'Terminologi Penting' : 'Key Glossary'}
                </h4>
                <div className="space-y-4 text-xs">
                  {activeChapter.definitions.map((def, idx) => (
                    <div key={idx} className="border-b border-slate-200 pb-3 last:border-0 last:pb-0">
                      <span className="font-bold text-slate-900 block mb-1">
                        {langMode === 'malay' ? def.term.ms : def.term.en}
                      </span>
                      <p className="text-slate-650 leading-relaxed">
                        {langMode === 'malay' ? def.meaning.ms : def.meaning.en}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Formulas */}
            {activeChapter.formulas.length > 0 && (
              <div className="bg-rose-50/50 p-6 rounded-xl border border-rose-100">
                <h4 className="text-rose-800 font-bold text-base mb-3 flex items-center gap-2">
                  <Calculator size={18} />
                  {langMode === 'malay' ? 'Rumus Penting' : 'Formula Guide'}
                </h4>
                <div className="space-y-4 text-xs">
                  {activeChapter.formulas.map((f, idx) => (
                    <div key={idx} className="space-y-2">
                      <span className="font-bold text-slate-900 block">
                        {langMode === 'malay' ? f.title.ms : f.title.en}
                      </span>
                      <div className="p-3 bg-white font-mono text-center rounded border border-rose-200 text-xs overflow-x-auto text-slate-800">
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

            {/* Examples */}
            {activeChapter.examples.length > 0 && (
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-4">
                <h4 className="text-slate-900 font-bold text-base border-b pb-2">
                  {langMode === 'malay' ? 'Contoh Jalan Pengiraan' : 'Worked Example'}
                </h4>
                {activeChapter.examples.map((ex) => (
                  <div key={ex.id} className="space-y-3 text-xs">
                    <span className="font-semibold text-rose-700 block mt-1">
                      ★ {langMode === 'malay' ? ex.title.ms : ex.title.en}
                    </span>
                    <div className="bg-slate-50 p-3 rounded text-slate-700 leading-relaxed">
                      {langMode === 'malay' ? ex.problem.ms : ex.problem.en}
                    </div>
                    <div className="space-y-2 pl-2 border-l-2 border-rose-200">
                      <span className="font-bold text-slate-800 block text-[11px]">{langMode === 'malay' ? 'Jalan Kerja:' : 'Steps Working:'}</span>
                      {ex.steps.map((st, sidx) => (
                        <p key={sidx} className="text-slate-600 text-[11px] leading-relaxed">
                          {renderDLP(st)}
                        </p>
                      ))}
                    </div>
                    <div className="p-2 bg-rose-100 text-rose-805 text-rose-900 rounded font-semibold text-center border border-rose-200">
                      {langMode === 'malay' ? ex.finalAnswer.ms : ex.finalAnswer.en}
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>
      )}

      {/* 2. ACTIVITY & SIMULATORS */}
      {activeTab === 'activity' && (
        <div className="space-y-6 animate-fadeIn font-sans">
          
          {/* Chapter 1: Composite simulator */}
          {selectedChapterId === 1 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Simulator controller inputs */}
                <div className="space-y-5">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-rose-600 uppercase tracking-widest block">Activity 1.1</span>
                    <h3 className="text-lg font-bold text-slate-900">{langMode === 'malay' ? 'Kalkulator Gubahan & Songsangan Linear' : 'Interactive Functional Composite Engine'}</h3>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-center text-xs font-mono text-white">
                    <div className="p-3 bg-rose-955 bg-indigo-950 rounded-xl shadow-inner">
                      f(x) = {coeffP}x + ({coeffQ})
                    </div>
                    <div className="p-3 bg-rose-955 bg-indigo-950 rounded-xl shadow-inner">
                      g(x) = {coeffR}x + ({coeffS})
                    </div>
                  </div>

                  {/* Coefficients setting */}
                  <div className="space-y-3 text-xs">
                    <div className="p-3.5 bg-slate-50 border rounded-xl space-y-2">
                      <span className="font-bold block">f(x) coefficients: p & q</span>
                      <div className="grid grid-cols-2 gap-2">
                        <input 
                          type="number" 
                          value={coeffP} 
                          onChange={(e) => setCoeffP(e.target.value)} 
                          className="p-1 px-3 border rounded text-center bg-white" 
                        />
                        <input 
                          type="number" 
                          value={coeffQ} 
                          onChange={(e) => setCoeffQ(e.target.value)} 
                          className="p-1 px-3 border rounded text-center bg-white" 
                        />
                      </div>
                    </div>

                    <div className="p-3.5 bg-slate-50 border rounded-xl space-y-2">
                      <span className="font-bold block">g(x) coefficients: r & s</span>
                      <div className="grid grid-cols-2 gap-2">
                        <input 
                          type="number" 
                          value={coeffR} 
                          onChange={(e) => setCoeffR(e.target.value)} 
                          className="p-1 px-3 border rounded text-center bg-white" 
                        />
                        <input 
                          type="number" 
                          value={coeffS} 
                          onChange={(e) => setCoeffS(e.target.value)} 
                          className="p-1 px-3 border rounded text-center bg-white" 
                        />
                      </div>
                    </div>

                    <div className="flex gap-2 items-center">
                      <label className="font-semibold text-slate-705 shrink-0">Object x evaluate value:</label>
                      <input 
                        type="number" 
                        value={evalX} 
                        onChange={(e) => setEvalX(e.target.value)} 
                        className="w-16 p-1 border rounded text-center" 
                      />
                    </div>
                  </div>

                </div>

                {/* Calculation outcomes steps */}
                {solveFuncs.valid && (
                  <div className="p-5 border border-rose-100 bg-rose-50/20 rounded-2xl space-y-4">
                    <span className="bg-rose-100 text-rose-800 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider inline-block">
                      {langMode === 'malay' ? 'Langkah Algebra' : 'Calculated Inversions'}
                    </span>

                    <div className="bg-white p-3.5 border rounded-lg text-xs font-mono space-y-1">
                      <strong className="text-rose-700 block text-xs">composite: fg(x):</strong>
                      {solveFuncs.stepsFG.map((line, idx) => (
                        <p key={idx}>• {line}</p>
                      ))}
                    </div>

                    <div className="bg-white p-3.5 border rounded-lg text-xs font-mono space-y-1">
                      <strong className="text-slate-800 block text-xs">inverse f⁻¹(x):</strong>
                      {solveFuncs.stepsInv.map((line, idx) => (
                        <p key={idx}>• {line}</p>
                      ))}
                    </div>

                    <div className="p-2.5 bg-rose-900 text-white text-center rounded-lg text-xs font-mono">
                      fg({evalX}) = {solveFuncs.valFGK}
                    </div>
                  </div>
                )}

              </div>
            </div>
          )}

          {/* Chapter 2: Completing the Square simulator */}
          {selectedChapterId === 2 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Inputs */}
                <div className="space-y-4">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-rose-600 uppercase tracking-widest block">Activity 2.1</span>
                    <h3 className="text-lg font-bold text-slate-900">{langMode === 'malay' ? 'Kalkulator Penyempurnaan Kuasa Dua' : 'Completing the Square Engine'}</h3>
                    <p className="text-xs text-slate-500">
                      {langMode === 'malay'
                        ? 'Tukar pemalar a, b dan c untuk menukar ungkapan kuadratik kepada bentuk bucu f(x) = a(x - h)² + k secara interaktif!'
                        : 'Change coefficients a, b, and c to convert general quadratics into vertex format f(x) = a(x - h)² + k.'}
                    </p>
                  </div>

                  <div className="bg-slate-900 text-white p-4 rounded-xl text-center text-sm font-mono shadow-inner">
                    f(x) = {sqA}x² + ({sqB})x + ({sqC})
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {['a', 'b', 'c'].map((letter, idx) => {
                      const val = idx === 0 ? sqA : idx === 1 ? sqB : sqC;
                      const setVal = idx === 0 ? setSqA : idx === 1 ? setSqB : setSqC;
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
                </div>

                {/* Steps Output */}
                {squareAnalysis.valid ? (
                  <div className="p-5 border border-rose-100 bg-rose-50/20 rounded-2xl space-y-4">
                    <span className="text-xs font-bold text-rose-800">{langMode === 'malay' ? 'Borang Bucu Terhitung:' : 'Calculated Vertex Form:'}</span>
                    <div className="p-3 bg-white text-center border rounded-xl font-mono font-bold text-rose-700">
                      {squareAnalysis.vertexExpr}
                    </div>

                    <div className="space-y-2 mt-2">
                      {squareAnalysis.steps.map((st, idx) => (
                        <div key={idx} className="p-2.5 bg-white border rounded text-[11px] text-slate-600 font-mono whitespace-pre-line">
                          {st}
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs text-center font-semibold text-slate-800 pt-2">
                      <div className="bg-white p-2.5 rounded border">
                        <span className="text-[10.5px] text-slate-400 block uppercase font-bold">{squareAnalysis.extType}</span>
                        <span className="block mt-1 font-mono text-slate-900">{squareAnalysis.vertexCoord}</span>
                      </div>
                      <div className="bg-white p-2.5 rounded border">
                        <span className="text-[10.5px] text-slate-400 block uppercase font-bold">{langMode === 'malay' ? 'Paksi Simetri' : 'Axis x'}</span>
                        <span className="block mt-1 font-mono text-rose-600">x = {squareAnalysis.h}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-3 bg-rose-50 text-rose-800 rounded font-bold text-xs">{squareAnalysis.error}</div>
                )}

              </div>
            </div>
          )}

          {/* Chapter 3 Simultaneous equations system simulator */}
          {selectedChapterId === 3 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Inputs values setting */}
                <div className="space-y-4">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-rose-600 uppercase tracking-widest block">Activity 3.1</span>
                    <h3 className="text-lg font-bold text-slate-900">{langMode === 'malay' ? 'Penyelesai Persamaan Serentak 2 Pembolehubah' : 'Linear Simultaneous Solver Tool'}</h3>
                    <p className="text-xs text-slate-500">
                      {langMode === 'malay'
                        ? 'Isi pekali pemalar bagi kedua-dua persamaan linear di bawah untuk mencari koordinat titik silang unik!'
                        : 'Adjust equations constants below to evaluate linear simultaneous variable bounds.'}
                    </p>
                  </div>

                  {/* Equation 1 inputs */}
                  <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl space-y-2 text-xs font-mono">
                    <span className="font-bold text-indigo-700 block">Equation (1): a1 x + b1 y = c1</span>
                    <div className="grid grid-cols-3 gap-2">
                      <input type="number" value={simA1} onChange={(e) => setSimA1(e.target.value)} className="p-1 border rounded text-center bg-white" placeholder="a1" />
                      <input type="number" value={simB1} onChange={(e) => setSimB1(e.target.value)} className="p-1 border rounded text-center bg-white" placeholder="b1" />
                      <input type="number" value={simC1} onChange={(e) => setSimC1(e.target.value)} className="p-1 border rounded text-center bg-white" placeholder="c1" />
                    </div>
                  </div>

                  {/* Equation 2 inputs */}
                  <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl space-y-2 text-xs font-mono">
                    <span className="font-bold text-emerald-700 block">Equation (2): a2 x + b2 y = c2</span>
                    <div className="grid grid-cols-3 gap-2">
                      <input type="number" value={simA2} onChange={(e) => setSimA2(e.target.value)} className="p-1 border rounded text-center bg-white" placeholder="a2" />
                      <input type="number" value={simB2} onChange={(e) => setSimB2(e.target.value)} className="p-1 border rounded text-center bg-white" placeholder="b2" />
                      <input type="number" value={simC2} onChange={(e) => setSimC2(e.target.value)} className="p-1 border rounded text-center bg-white" placeholder="c2" />
                    </div>
                  </div>
                </div>

                {/* Solving output results */}
                {simultaneousSolution.valid ? (
                  <div className="p-5 border border-rose-100 bg-rose-50/20 rounded-2xl space-y-4">
                    <span className="text-xs font-bold text-rose-800">{langMode === 'malay' ? 'Penyelesaian Koordinat Terhitung:' : 'Calculated Simultaneous Intersection:'}</span>
                    <div className="grid grid-cols-2 gap-2 text-center text-xs font-mono">
                      <div className="bg-white p-2 border rounded">
                        <span className="text-slate-400 text-[10px] block font-bold">x VALUE</span>
                        <span className="text-lg font-black block mt-1 text-slate-800">{simultaneousSolution.x}</span>
                      </div>
                      <div className="bg-white p-2 border rounded">
                        <span className="text-slate-400 text-[10px] block font-bold">y VALUE</span>
                        <span className="text-lg font-black block mt-1 text-rose-600">{simultaneousSolution.y}</span>
                      </div>
                    </div>

                    <div className="space-y-2 mt-3 font-mono text-[10.5px]">
                      {simultaneousSolution.steps?.map((log, idx) => (
                        <div key={idx} className="p-2 bg-white border rounded text-slate-650">
                          {log}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="p-3 bg-rose-50 text-rose-850 rounded text-xs font-bold">{simultaneousSolution.error}</div>
                )}

              </div>
            </div>
          )}

        </div>
      )}

      {/* 3. PRACTICE QUIZ */}
      {activeTab === 'quiz' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
          {!quizFinished ? (
            <div className="space-y-6">
              
              <div className="flex justify-between items-center text-xs">
                <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-semibold">
                  {langMode === 'malay' ? 'Soalan' : 'Question'} {currentQuestionIndex + 1} / {activeChapter.questions.length}
                </span>
                <span className="text-slate-500">
                  {langMode === 'malay' ? 'Markah Semasa:' : 'Current score:'} <strong className="text-rose-605 text-sm">{score}</strong>
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-rose-600 h-1.5 rounded-full transition-all duration-300" 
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
                        ? 'bg-rose-50 border-rose-500 text-rose-800 ring-1 ring-rose-500' 
                        : 'bg-rose-100 border-rose-500 text-rose-800 ring-1 ring-rose-500';
                    } else if (isCorrect) {
                      btnStyle = 'bg-rose-50 border-rose-500 text-rose-800';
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
                <div className="bg-rose-50 text-rose-950 border border-rose-200 p-4 rounded-xl text-xs space-y-1">
                  <span className="font-bold block text-rose-805 text-rose-850">✓ {langMode === 'malay' ? 'Sebab & Kesimpulan Jawapan KSSM:' : 'Full SPM Explanatory Solution:'}</span>
                  <p className="leading-relaxed">{renderDLP(activeChapter.questions[currentQuestionIndex].solution)}</p>
                </div>
              )}

            </div>
          ) : (
            /* Finished quiz view */
            <div className="text-center py-10 space-y-6 max-w-md mx-auto">
              <div className="inline-flex justify-center items-center w-20 h-20 bg-rose-100 text-rose-600 rounded-full">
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
                <span className="text-xs font-medium text-rose-600 block mt-2">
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
                className="bg-rose-600 text-white hover:bg-rose-700 font-semibold px-6 py-2.5 rounded-lg text-sm transition-all shadow-sm cursor-pointer"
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
