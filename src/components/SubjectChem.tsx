/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { 
  chemistryChapters, 
  chemistryStorageRules, 
  balancingEquations 
} from '../data/chemistryData';
import { LanguageMode } from '../types';
import { 
  FlaskConical, 
  ShieldAlert, 
  Box, 
  ClipboardCheck, 
  HelpCircle, 
  ArrowRight, 
  CheckCircle, 
  X, 
  Award,
  Flame,
  AlertOctagon,
  BookMarked,
  Play,
  Activity,
  Zap,
  Sparkles,
  RotateCcw
} from 'lucide-react';

interface SubjectChemProps {
  langMode: LanguageMode;
}

export default function SubjectChem({ langMode }: SubjectChemProps) {
  const [selectedChapterId, setSelectedChapterId] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'notes' | 'activity' | 'quiz'>('notes');
  
  const activeChapter = useMemo(() => {
    return chemistryChapters.find(ch => ch.id === selectedChapterId) || chemistryChapters[0];
  }, [selectedChapterId]);

  // Quiz state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [answersHistory, setAnswersHistory] = useState<{ [key: number]: boolean }>({});

  // Chapter 1: Storage matching game state
  const [selectedChemId, setSelectedChemId] = useState<string | null>(null);
  const [matchingFeedback, setMatchingFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [solvedChems, setSolvedChems] = useState<string[]>([]);
  const [matchingStatus, setMatchingStatus] = useState<string>('Select a chemical substance from above to classify its storage!');

  // Chapter 1: Emergency spill simulator state (Mercury Spill vs Acid Spill)
  const [activeScenario, setActiveScenario] = useState<'mercury' | 'acid'>('mercury');
  const [scenarioStep, setScenarioStep] = useState<number>(0);
  const [simError, setSimError] = useState<string | null>(null);
  const [simCompleted, setSimCompleted] = useState<boolean>(false);

  // Chapter 2: Heating curve simulation state
  const [heatingTemp, setHeatingTemp] = useState<number>(-10);
  const [isHeating, setIsHeating] = useState<boolean>(false);
  const [heatingPhase, setHeatingPhase] = useState<'solid' | 'melting' | 'liquid' | 'boiling' | 'gas'>('solid');
  const [heatingLog, setHeatingLog] = useState<string>('Ready to begin heating.');

  // Chapter 3: Equation balancer game state
  const [activeEquationIndex, setActiveEquationIndex] = useState<number>(0);
  const [userCoefs, setUserCoefs] = useState<{ [key: string]: string }>({ c1: '', c2: '', c3: '', c4: '' });
  const [equationFeedback, setEquationFeedback] = useState<string>('Enter the correct balancing integers (use 1 if no multiplier).');
  const [equationSuccess, setEquationSuccess] = useState<boolean>(false);
  const [equationScore, setEquationScore] = useState<number>(0);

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

  // Chapter 1: Storage game checker
  const handleMatchStorage = (ruleCode: string) => {
    if (!selectedChemId) {
      setMatchingStatus(langMode === 'malay' ? 'Sila pilih sebatian kimia di atas dahulu!' : 'Please pick a chemical substance from above first!');
      return;
    }

    const item = chemistryStorageRules.find(c => c.id === selectedChemId);
    if (!item) return;

    if (item.ruleCode === ruleCode) {
      setMatchingFeedback('correct');
      setSolvedChems([...solvedChems, item.id]);
      setMatchingStatus(
        langMode === 'malay'
          ? `Sempurna! ${item.chemical.ms} mesti disimpan dalam ${item.ruleName.ms}. Penjelasan: ${item.explanation.ms}`
          : `Excellent! ${item.chemical.en} must be stored ${item.ruleName.en}. Reasoning: ${item.explanation.en}`
      );
      setSelectedChemId(null);
    } else {
      setMatchingFeedback('incorrect');
      setMatchingStatus(
        langMode === 'malay'
          ? `Pilihan kurang tepat untuk ${item.chemical.ms}. Pikirkan kestabilannya terhadap cahaya atau kelembapan.`
          : `That is not the safest storage for ${item.chemical.en}. Think about its light-sensitivity or level of toxicity.`
      );
    }
  };

  // Chapter 1 Spill Simulator scenarios
  const mercurySteps = [
    {
      id: 'm1',
      choices: [
        { text: { en: 'Sprinkle water on the mercury puddle', ms: 'Tuang air ke atas lopak merkuri' }, correct: false, msg: { en: 'Water does not stop toxic mercury from evaporating into the air.', ms: 'Air tidak menghalang merkuri toksik daripada meruap ke udara.' } },
        { text: { en: 'Sprinkle sulphur powder over the spill', ms: 'Tabur serbuk sulfur ke atas tumpahan' }, correct: true, msg: { en: 'Correct! Sulphur reacts with mercury to form stable Mercuric Sulphide (HgS) which stops the vapors.', ms: 'Betul! Sulfur bertindak balas menghasilkan Merkuri Sulfida (HgS) yang stabil dan menghentikan pembentukan wap toksik.' } }
      ]
    },
    {
      id: 'm2',
      choices: [
        { text: { en: 'Scrub with a rough laboratory brush', ms: 'Sental menggunakan berus kasar makmal' }, correct: false, msg: { en: 'Brush friction breaks mercury into tinier beads, accelerating toxic vapor releases.', ms: 'Geseran berus memecahkan merkuri kepada butiran lebih halus, mempercepat peresapan wap toksik.' } },
        { text: { en: 'Isolate the room area and call the fire department immediately', ms: 'Isytihar kawasan tumpahan sebagai kawasan larangan dan hubungi bomba segera' }, correct: true, msg: { en: 'Correct. Because mercury is highly neurotoxic, professional cleanup is crucial.', ms: 'Betul. Kerana merkuri adalah neurotoksik kuat, pembersihan profesional adalah sangat kritikal.' } }
      ]
    }
  ];

  const acidSteps = [
    {
      id: 'a1',
      choices: [
        { text: { en: 'Flush the splashed skin area with plenty of flowing water', ms: 'Bilas kawasan kulit terpercik dengan aliran air yang banyak' }, correct: true, msg: { en: 'Correct! Immediately rinsing dilute/concentrated acid away reduces tissue burns.', ms: 'Betul! Membilas dengan segera mengurangkan luka terbakar tisu akibat asid.' } },
        { text: { en: 'Rub with dry tissue paper vigorously', ms: 'Gosok dengan tisu kering secara agresif' }, correct: false, msg: { en: 'Friction and scrubbing can aggravate skin irritation and push the acid deeper.', ms: 'Gosokan boleh memburukkan kecederaan kulit dan menolak asid lebih mendalam.' } }
      ]
    }
  ];

  const currentStepsList = activeScenario === 'mercury' ? mercurySteps : acidSteps;

  const handleScenarioChoice = (isCorrect: boolean, errorMsg: { en: string; ms: string }) => {
    if (isCorrect) {
      setSimError(null);
      if (scenarioStep < currentStepsList.length - 1) {
        setScenarioStep(scenarioStep + 1);
      } else {
        setSimCompleted(true);
      }
    } else {
      setSimError(t(errorMsg));
    }
  };

  const handleResetScenario = () => {
    setScenarioStep(0);
    setSimError(null);
    setSimCompleted(false);
  };

  // Chapter 2: Heat simulator
  const handleStepHeat = () => {
    if (heatingTemp >= 110) {
      setHeatingLog(langMode === 'malay' ? 'Pemanasan selesai! Sampel kini gas sepenuhnya.' : 'Heating completed! All sample molecules are gas state.');
      return;
    }
    
    let nextTemp = heatingTemp + 10;
    
    // Melting point at 0 (stay there for 2 iterations)
    if (nextTemp === 0 && heatingPhase === 'solid') {
      nextTemp = 0;
      setHeatingPhase('melting');
      setHeatingLog(langMode === 'malay' ? 'Melebur (0°C): Haba diserap digunakan untuk meleburkan kekisi ais tegar menjadi cecair bebas.' : 'Melting (0°C): Retained heat energy breaks solid intermolecular lattices into loose bonds.');
    } else if (heatingTemp === 0 && heatingPhase === 'melting') {
      nextTemp = 10;
      setHeatingPhase('liquid');
      setHeatingLog(langMode === 'malay' ? 'Cecair: Suhu naik semula apabila semua pepejal telah cair dilarutkan.' : 'Liquid state: Temperature resumes escalations as all solid compounds dissolved.');
    }
    // Boiling point at 100 (stay there for 2 iterations)
    else if (nextTemp === 100 && heatingPhase === 'liquid') {
      nextTemp = 100;
      setHeatingPhase('boiling');
      setHeatingLog(langMode === 'malay' ? 'Mendidih (100°C): Suhu sekira tetap kerana tenaga disalurkan mengatasi daya kohesif sepenuhnya.' : 'Boiling (100°C): Value plates as incoming energy works to overcome cohesive forces completely.');
    } else if (heatingTemp === 100 && heatingPhase === 'boiling') {
      nextTemp = 110;
      setHeatingPhase('gas');
      setHeatingLog(langMode === 'malay' ? 'Wap Gas: Zarah kini bergerak secara rawak dengan pergerakan berkelajuan tinggi.' : 'Gas Vapor: Sublimated particles now move independently at high supersonic speeds.');
    } else {
      // General warming transitions
      if (nextTemp < 0) {
        setHeatingPhase('solid');
        setHeatingLog(langMode === 'malay' ? 'Pepejal Sejuk: Ais menyerap tenaga termal, mengecilkan fasa goyangan.' : 'Ice Solid warming: Absorbing thermal vibration within rigid lattice centers.');
      } else if (nextTemp > 0 && nextTemp < 100) {
        setHeatingPhase('liquid');
        setHeatingLog(langMode === 'malay' ? 'Suhu air meningkat mantap.' : 'Liquid water temperature climbing steadily.');
      }
    }

    setHeatingTemp(nextTemp);
  };

  // Chapter 3: Equation balancer validation
  const handleCheckEquation = () => {
    const eq = balancingEquations[activeEquationIndex];
    if (!eq) return;

    let isCorrect = true;
    Object.keys(eq.inputs).forEach((key) => {
      if (userCoefs[key]?.trim() !== eq.inputs[key]) {
        isCorrect = false;
      }
    });

    if (isCorrect) {
      setEquationFeedback(langMode === 'malay' ? 'Sempurna! Pekali seimbang dikesan.' : 'Excellent! The stoichiometric counts are mathematically balanced.');
      setEquationSuccess(true);
      setEquationScore(equationScore + 20);
    } else {
      setEquationFeedback(langMode === 'malay' ? 'Bilangan unsur belum sama. Sila semak semula pemalar reaktan.' : 'Element count mismatch. Review the multiplier on both sides of the reaction.');
      setEquationSuccess(false);
    }
  };

  const handleNextEquation = () => {
    setEquationSuccess(false);
    setUserCoefs({ c1: '', c2: '', c3: '', c4: '' });
    setEquationFeedback('Enter the correct balancing integers (use 1 if no multiplier).');
    
    if (activeEquationIndex < balancingEquations.length - 1) {
      setActiveEquationIndex(activeEquationIndex + 1);
    } else {
      setActiveEquationIndex(0);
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
    
    // Reset activity elements
    setSolvedChems([]);
    setSelectedChemId(null);
    setHeatingTemp(-10);
    setHeatingPhase('solid');
    setHeatingLog('Ready to begin heating.');
    setActiveScenario('mercury');
    setScenarioStep(0);
    setSimCompleted(false);
    setActiveEquationIndex(0);
    setUserCoefs({ c1: '', c2: '', c3: '', c4: '' });
    setEquationFeedback('Enter the correct balancing integers (use 1 if no multiplier).');
    setEquationSuccess(false);
  };

  return (
    <div className="space-y-6">
      {/* Subject Header Card */}
      <div className="bg-sky-600 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 transform translate-y-4 translate-x-4">
          <FlaskConical size={200} />
        </div>
        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap gap-2">
            <span className="bg-sky-700/80 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase">
              KSSM SPM Chemistry
            </span>
            <span className="bg-sky-500 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase">
              Form 4 High Yield
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight">
            {langMode === 'malay' ? 'Hab Kajian Kimia Tingkatan 4' : 'Form 4 Chemistry Study Hub'}
          </h2>
          <p className="text-sky-100 max-w-2xl text-sm">
            {langMode === 'malay' 
              ? 'Kaji tindak balas kimia, reka bentuk atom isotop, pengiraan mol empirik, serta kaedah menyeimbangkan gas saintifik.' 
              : 'Study chemical reactions, subatomic particles, empirical mole formulas, and stoichiometric stoichiometry laws.'}
          </p>

          {/* Chapter Selector Navigation Pills */}
          <div className="pt-2 border-t border-sky-400/40 mt-3">
            <div className="text-xs font-semibold text-sky-100 mb-2">
              {langMode === 'malay' ? 'Pilih Bab Pembelajaran:' : 'Select Learning Chapter:'}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {chemistryChapters.map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => handleResetForNewChapter(ch.id)}
                  className={`px-3 py-2 text-left rounded-xl transition-all ${
                    selectedChapterId === ch.id
                      ? 'bg-white text-sky-800 font-bold shadow-sm ring-1 ring-sky-500'
                      : 'bg-sky-700/50 text-white hover:bg-sky-700 hover:text-sky-50'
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
      <div className="bg-sky-50 border border-sky-200/50 rounded-xl p-5 space-y-1.5">
        <div className="flex items-center gap-2 text-sky-850 font-bold text-sm">
          <Sparkles className="text-sky-600" size={16} />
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
              ? 'bg-sky-50 text-sky-700 border-b-2 border-sky-600'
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
              ? 'bg-sky-50 text-sky-700 border-b-2 border-sky-600'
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
              ? 'bg-sky-50 text-sky-700 border-b-2 border-sky-600'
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
                <FlaskConical size={20} className="text-sky-600" />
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
                  <h4 className="font-bold text-slate-800 text-sm">1.1 {langMode === 'malay' ? 'Kaedah Saintifik & Pemboleh Ubah' : 'Scientific Variables Methodology'}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Eksperimen kimia memerlukan pengenalpastian variables:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                      <span className="font-semibold text-slate-900 block mb-1">⚡ Manipulated</span>
                      <p className="text-slate-500">{langMode === 'malay' ? 'Faktor yang dimalarkan secara sengaja diganti luar.' : 'The condition intentionally customized.'}</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                      <span className="font-semibold text-slate-900 block mb-1">📈 Responding</span>
                      <p className="text-slate-500">{langMode === 'malay' ? 'Hasil dinilai yang diukur.' : 'The result measured at the end.'}</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                      <span className="font-semibold text-slate-900 block mb-1">🔒 Constant</span>
                      <p className="text-slate-500">{langMode === 'malay' ? 'Semua faktor lain dikekalkan sama tetap.' : 'Ambient settings to maintain unchanged.'}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-3">
                  <h4 className="font-bold text-slate-800 text-sm">1.2 {langMode === 'malay' ? 'Penyimpanan Reagen Berbahaya KSSM' : 'Safety Hazard Storage Classes'}</h4>
                  <div className="space-y-2">
                    {chemistryStorageRules.map(rule => (
                      <div key={rule.id} className="p-3 rounded-lg border border-slate-200 bg-slate-50 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-800">{t(rule.chemical)}</span>
                          <span className="text-[10px] text-rose-600">Hazard: {t(rule.danger)}</span>
                        </div>
                        <div className="text-sky-800 font-bold sm:text-right text-[11px]">
                          {t(rule.ruleName)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {selectedChapterId === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-3">
                  <h4 className="font-bold text-slate-850 text-emerald-800 text-sm">2.1 {langMode === 'malay' ? 'Teori Kinetik Jirim & Tiga Keadaan' : 'Kinetic Particle Theory'}</h4>
                  <p className="text-slate-600 leading-relaxed text-[11px]">
                    {langMode === 'malay'
                      ? 'Zarah mempunyai tenaga kinetik tinggi dalam fasa gas daripada pepejal. Elektron mengorbit manakala struktur protons and neutrons bersatu di tengah nukleus.'
                      : 'Matter is structured by particles (atoms/molecules/ions) in random thermal motion. Heating provides heat energy, yielding kinetic acceleration.'}
                  </p>
                  <table className="w-full border text-[10px] text-left">
                    <thead>
                      <tr className="bg-slate-50">
                        <th className="p-1.5 border">State</th>
                        <th className="p-1.5 border">Arrangement</th>
                        <th className="p-1.5 border">Motion</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="p-1.5 border font-semibold">Solid</td>
                        <td className="p-1.5 border">Very closely packed</td>
                        <td className="p-1.5 border">Vibrate in fixed positions</td>
                      </tr>
                      <tr>
                        <td className="p-1.5 border font-semibold">Liquid</td>
                        <td className="p-1.5 border">Closely packed, loose</td>
                        <td className="p-1.5 border">Slide and roll over each other</td>
                      </tr>
                      <tr>
                        <td className="p-1.5 border font-semibold">Gas</td>
                        <td className="p-1.5 border">Far apart</td>
                        <td className="p-1.5 border">Random supersonic motions</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-3">
                  <h4 className="font-bold text-slate-850 text-emerald-800 text-sm">2.2 {langMode === 'malay' ? 'Rajah Nuklid KSSM & Isotop' : 'Nuclide Notation & Isotopes'}</h4>
                  <p className="text-slate-600 leading-relaxed text-[11px]">
                    Isotopes are atoms of the same element with the same number of protons but different number of neutrons.
                  </p>
                  <div className="p-3 bg-sky-50 rounded border border-sky-200 font-mono text-center text-xs">
                    <span className="text-lg font-black block"><sup>A</sup><sub>Z</sub>X</span>
                    <span className="text-[10px] text-slate-500 text-center block">
                      A = Nucleon Number (Protons + Neutrons)<br/>
                      Z = Proton Number / Atomic Number<br/>
                      X = Chemical symbol
                    </span>
                  </div>
                  <div className="border p-2.5 rounded bg-slate-50 text-[10px] text-slate-500">
                    Use Carbon-14 for archaeological dating, and Cobalt-60 for cancer radiotherapy treatments!
                  </div>
                </div>
              </div>
            )}

            {selectedChapterId === 3 && (
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-4">
                  <h4 className="font-bold text-slate-800 text-sm">3.1 {langMode === 'malay' ? 'Konsep Mol dan Nisbah Stoikiometri' : 'Stoichiometry & Mole Concept'}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {langMode === 'malay'
                      ? 'Satu mol mengandungi tepat 6.02 × 10²³ zarah (Pemalar Avogadro). Stoikiometri membolehkan kita mengaitkan nisbah mol bahan reaktan dengan hasil.'
                      : 'One mole of any substance contains exactly 6.02 × 10²³ particles (Avogadro Constant). Stoichiometry guides balanced chemical calculation steps.'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                      <span className="font-bold text-slate-900 block">🔬 Empirical Formula</span>
                      <p className="text-slate-500 leading-relaxed text-[11px]">
                        The chemical formula showing the simplest whole-number ratio of atoms of each element in a compound.
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                      <span className="font-bold text-slate-900 block">💎 Molecular Formula</span>
                      <p className="text-slate-500 leading-relaxed text-[11px]">
                        The actual chemical formula showing the actual number of atoms of each element present in a molecule.
                      </p>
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
                <h4 className="text-sky-800 font-bold text-base mb-4 flex items-center gap-2">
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
              <div className="bg-sky-50/50 p-6 rounded-xl border border-sky-100">
                <h4 className="text-sky-800 font-bold text-base mb-3 flex items-center gap-2">
                  <Zap size={18} />
                  {langMode === 'malay' ? 'Formula Molekul' : 'Key Formulas'}
                </h4>
                <div className="space-y-4 text-xs">
                  {activeChapter.formulas.map((f, idx) => (
                    <div key={idx} className="space-y-2">
                      <span className="font-bold text-slate-900 block">
                        {langMode === 'malay' ? f.title.ms : f.title.en}
                      </span>
                      <div className="p-3 bg-white font-mono text-center rounded border border-sky-200 text-xs overflow-x-auto text-slate-800">
                        {langMode === 'malay' ? f.plainText.ms : f.plainText.en}
                      </div>
                      <p className="text-slate-600 leading-relaxed text-[11px]">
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
                    <span className="font-semibold text-sky-700 block text-xs">
                      ★ {langMode === 'malay' ? ex.title.ms : ex.title.en}
                    </span>
                    <div className="bg-slate-50 p-3 rounded text-slate-700 leading-relaxed font-sans">
                      {langMode === 'malay' ? ex.problem.ms : ex.problem.en}
                    </div>
                    <div className="space-y-2 pl-2 border-l-2 border-sky-200">
                      <span className="font-bold text-slate-800 block text-[11px]">{langMode === 'malay' ? 'Langkah Kerja:' : 'Working Steps:'}</span>
                      {ex.steps.map((st, sidx) => (
                        <p key={sidx} className="text-slate-600 text-[11px] whitespace-pre-line last:mb-0 mb-1.5">
                          {renderDLP(st)}
                        </p>
                      ))}
                    </div>
                    <div className="p-2 bg-sky-100 text-sky-800 rounded font-semibold text-center border border-sky-200 leading-relaxed">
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
          
          {/* Chapter 1 Labs: Storage and Spills */}
          {selectedChapterId === 1 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Storage matcher */}
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-sky-600 uppercase tracking-widest block">Activity 1.1</span>
                  <h3 className="font-bold text-slate-900 text-base">{langMode === 'malay' ? 'Klasifikasi Kabinet Bahan Reaktif' : 'Chemical Cabinet Matcher'}</h3>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  {chemistryStorageRules.map((item) => {
                    const isSolved = solvedChems.includes(item.id);
                    const isSelected = selectedChemId === item.id;
                    
                    return (
                      <button
                        key={item.id}
                        disabled={isSolved}
                        onClick={() => {
                          setSelectedChemId(item.id);
                          setMatchingFeedback(null);
                        }}
                        className={`p-2 rounded border text-left flex flex-col justify-between ${
                          isSolved 
                            ? 'opacity-40 bg-slate-100 text-slate-400' 
                            : isSelected 
                              ? 'border-sky-500 bg-sky-50/10 ring-2 ring-sky-500 font-bold' 
                              : 'bg-white hover:bg-slate-50 border-slate-200'
                        }`}
                      >
                        <span className="text-slate-850 font-bold text-[11px]">{t(item.chemical)}</span>
                        <span className="text-[9px] uppercase tracking-wide text-slate-400 font-mono mt-1">
                          {isSolved ? '✓ STORED' : 'PENDING'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Cabinet slots */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-center text-[10px]">
                  {[
                    { code: 'paraffin', name: { en: 'Paraffin Oil', ms: 'Parafin' } },
                    { code: 'amber', name: { en: 'Amber Glass', ms: 'Amber' } },
                    { code: 'heat_away', name: { en: 'Cold Space', ms: 'Dingin' } },
                    { code: 'locked', name: { en: 'Lock Poison', ms: 'Racun' } }
                  ].map(cab => (
                    <button
                      key={cab.code}
                      onClick={() => handleMatchStorage(cab.code)}
                      className="p-2 border rounded hover:border-sky-500 bg-slate-50 hover:bg-sky-50 font-bold text-slate-700"
                    >
                      🧪 {t(cab.name)}
                    </button>
                  ))}
                </div>

                <p className="text-[11px] p-2 bg-slate-50 border text-slate-600 rounded text-center font-medium">
                  {matchingStatus}
                </p>
              </div>

              {/* Spill simulator */}
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-sky-600 uppercase tracking-widest block">Activity 1.2</span>
                  <h3 className="font-bold text-slate-900 text-base">{langMode === 'malay' ? 'Simulasi Tumpahan Kemalangan' : 'Lab Spill Emergency'}</h3>
                </div>

                {/* Gameplay elements */}
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={() => { setActiveScenario('mercury'); handleResetScenario(); }}
                    className={`px-3 py-1.5 text-[11px] font-bold rounded border ${activeScenario === 'mercury' ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-white text-slate-600'}`}
                  >
                    🌡️ Mercury Spill
                  </button>
                  <button
                    onClick={() => { setActiveScenario('acid'); handleResetScenario(); }}
                    className={`px-3 py-1.5 text-[11px] font-bold rounded border ${activeScenario === 'acid' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-white text-slate-600'}`}
                  >
                    🧪 Acid Spill
                  </button>
                </div>

                {!simCompleted ? (
                  <div className="space-y-3 pt-2 text-xs">
                    <div className="p-3 bg-slate-50 rounded border text-slate-700">
                      {activeScenario === 'mercury' ? (
                        scenarioStep === 0 ? 'A thermometer breaks. Mercury beads roll on the floor. First action?' : 'Sulphur added. How is solid rest material discarded?'
                      ) : (
                        'Concentrated acid spills on a skin, burning tissue. First action?'
                      )}
                    </div>

                    {simError && <p className="text-rose-600 font-bold text-[11px] text-center">❌ {simError}</p>}

                    <div className="flex flex-col gap-1.5">
                      {currentStepsList[scenarioStep]?.choices.map((choice, cidx) => (
                        <button
                          key={cidx}
                          onClick={() => handleScenarioChoice(choice.correct, choice.msg)}
                          className="p-3 bg-white hover:bg-slate-50 border rounded text-left"
                        >
                          {t(choice.text)}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4 space-y-2">
                    <span className="text-emerald-700 font-bold text-xs block">🎉 Senario Selesai! Emergency protocol cleared perfectly.</span>
                    <button onClick={handleResetScenario} className="px-3 py-1.5 bg-slate-900 text-white rounded text-[11px]">Replay</button>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* Chapter 2 Labs: Heating Curve Visualizer */}
          {selectedChapterId === 2 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
              <div className="text-center max-w-xl mx-auto space-y-1">
                <span className="text-[10px] font-bold text-sky-600 uppercase tracking-widest block">Activity 2.1</span>
                <h3 className="text-xl font-bold text-slate-900">Heating Curve Plateaus Simulator</h3>
                <p className="text-xs text-slate-500">
                  {langMode === 'malay'
                    ? 'Ketik "Panaskan Hab" di bawah untuk melihat peningkatan suhu. Perhatikan kenapa plot suhu mendatar di takat lebur (0°C) dan didih (100°C)!'
                    : 'Click "Warm Sample" button repeatedly to heat the ice sample. Notice how temperature remains static at 0°C and 100°C plateaus.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                
                {/* State graph visualizer */}
                <div className="bg-slate-900 rounded-xl p-5 border border-slate-800 text-white font-mono text-center space-y-4">
                  <span className="text-[10px] text-sky-400 block tracking-widest uppercase">LAB DATA PLOTTER</span>
                  
                  {/* Thermometer scale bar */}
                  <div className="flex items-end justify-center gap-4 h-32 pt-2">
                    <div className="w-6 bg-slate-800 rounded-full h-full relative overflow-hidden flex flex-col justify-end">
                      <div 
                        className={`w-full rounded-full transition-all duration-300 ${
                          heatingPhase === 'melting' || heatingPhase === 'boiling' ? 'bg-amber-500' : 'bg-rose-600'
                        }`} 
                        style={{ height: `${((heatingTemp + 10) / 120) * 100}%` }}
                      />
                    </div>
                    
                    <div className="text-left py-4 text-xs space-y-1">
                      <div className="text-xl font-extrabold text-white">{heatingTemp}°C</div>
                      <div className="text-slate-400 text-[10px]">
                        Phase: <span className="text-sky-400 uppercase font-black">{heatingPhase}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-950 rounded text-left text-[11px] text-slate-300 leading-relaxed font-sans border border-slate-850">
                    <strong>Process log:</strong> {heatingLog}
                  </div>
                </div>

                {/* State simulation guides */}
                <div className="space-y-4 text-xs font-sans">
                  <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
                    <span className="font-bold text-slate-900 block mb-1">💡 SPM High-Yield Core Secret:</span>
                    <p className="text-slate-700 leading-normal text-[11px]">
                      {langMode === 'malay'
                        ? 'Semasa takat lebur/didih, suhu tidak meningkat kerana haba yang diserap dari luar digunakan sepenuhnya untuk mengatasi daya tarikan zarah (intermolecular forces) agar bertukar fasa.'
                        : 'During state changes (melting/boiling), absolute temperature stabilizes because the overall latent heat absorbed is consumed solely to weaken particle attractive bounds rather than raising kinetic velocity.'}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={handleStepHeat}
                      className="flex-1 py-3 bg-sky-600 hover:bg-sky-700 text-white rounded-lg font-bold transition-all text-xs cursor-pointer text-center"
                    >
                      🔥 {langMode === 'malay' ? 'Panaskan Sampel Ais (+10°C)' : 'Warm Sample (+10°C)'}
                    </button>
                    <button
                      onClick={() => {
                        setHeatingTemp(-10);
                        setHeatingPhase('solid');
                        setHeatingLog('Ready to begin heating.');
                      }}
                      className="py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg font-bold transition-all text-xs cursor-pointer"
                    >
                      <RotateCcw size={16} />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Chapter 3 Labs: Equation balancer */}
          {selectedChapterId === 3 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
              <div className="text-center max-w-xl mx-auto space-y-1">
                <span className="text-[10px] font-bold text-sky-600 uppercase tracking-widest block">Activity 3.1</span>
                <h3 className="text-xl font-bold text-slate-900">KSSM Chemical Stoichiometry Balancer</h3>
                <p className="text-xs text-slate-500">
                  {langMode === 'malay'
                    ? 'Seimbangkan tindak balas kimia di bawah dengan mengisi pekali integer terkecil (guna "1" sekiranya tiada gandaan).'
                    : 'Balance the stoichiometric formula below. Enter basic whole numbers in place of blanks (enter "1" if coefficient is unmodified).'}
                </p>
              </div>

              {balancingEquations[activeEquationIndex] && (
                <div className="max-w-md mx-auto border border-dashed border-slate-200 p-6 rounded-2xl space-y-6 bg-slate-50/50">
                  <div className="flex justify-between items-center text-xs">
                    <span className="bg-white px-2.5 py-1 border rounded text-slate-600">
                      Reaction {activeEquationIndex + 1} / {balancingEquations.length}
                    </span>
                    <span className="font-bold text-slate-800">
                      Balanced Points: <strong className="text-sky-650 text-sm">{equationScore}</strong>
                    </span>
                  </div>

                  {/* Balanced render box */}
                  <div className="p-4 bg-slate-900 rounded-xl text-center text-white font-mono text-base font-black relative overflow-hidden flex items-center justify-center gap-2">
                    {/* H2 + O2 -> H2O balance inputs */}
                    {activeEquationIndex === 0 && (
                      <div className="flex items-center gap-1">
                        <input 
                          type="text" 
                          value={userCoefs.c1 || ''} 
                          onChange={(e) => setUserCoefs({ ...userCoefs, c1: e.target.value })}
                          className="w-8 py-1 bg-slate-800 text-center rounded border border-slate-600 text-white font-mono font-bold"
                          placeholder="?"
                        />
                        <span>H₂</span>
                        <span className="mx-1 text-slate-500">+</span>
                        <input 
                          type="text" 
                          value={userCoefs.c2 || ''} 
                          onChange={(e) => setUserCoefs({ ...userCoefs, c2: e.target.value })}
                          className="w-8 py-1 bg-slate-800 text-center rounded border border-slate-600 text-white font-mono font-bold"
                          placeholder="?"
                        />
                        <span>O₂</span>
                        <span className="mx-2 text-sky-400">→</span>
                        <input 
                          type="text" 
                          value={userCoefs.c3 || ''} 
                          onChange={(e) => setUserCoefs({ ...userCoefs, c3: e.target.value })}
                          className="w-8 py-1 bg-slate-800 text-center rounded border border-slate-600 text-white font-mono font-bold"
                          placeholder="?"
                        />
                        <span>H₂O</span>
                      </div>
                    )}

                    {/* N2 + H2 -> NH3 balance inputs */}
                    {activeEquationIndex === 1 && (
                      <div className="flex items-center gap-1">
                        <input 
                          type="text" 
                          value={userCoefs.c1 || ''} 
                          onChange={(e) => setUserCoefs({ ...userCoefs, c1: e.target.value })}
                          className="w-8 py-1 bg-slate-800 text-center rounded border border-slate-600 text-white font-mono font-bold"
                          placeholder="?"
                        />
                        <span>N₂</span>
                        <span className="mx-1 text-slate-500">+</span>
                        <input 
                          type="text" 
                          value={userCoefs.c2 || ''} 
                          onChange={(e) => setUserCoefs({ ...userCoefs, c2: e.target.value })}
                          className="w-8 py-1 bg-slate-800 text-center rounded border border-slate-600 text-white font-mono font-bold"
                          placeholder="?"
                        />
                        <span>H₂</span>
                        <span className="mx-2 text-sky-400">→</span>
                        <input 
                          type="text" 
                          value={userCoefs.c3 || ''} 
                          onChange={(e) => setUserCoefs({ ...userCoefs, c3: e.target.value })}
                          className="w-8 py-1 bg-slate-800 text-center rounded border border-slate-600 text-white font-mono font-bold"
                          placeholder="?"
                        />
                        <span>NH₃</span>
                      </div>
                    )}

                    {/* Mg + HCl -> MgCl2 + H2 balance inputs */}
                    {activeEquationIndex === 2 && (
                      <div className="flex items-center flex-wrap gap-1">
                        <input 
                          type="text" 
                          value={userCoefs.c1 || ''} 
                          onChange={(e) => setUserCoefs({ ...userCoefs, c1: e.target.value })}
                          className="w-8 py-1 bg-slate-800 text-center rounded border border-slate-600 text-white font-mono font-bold"
                          placeholder="?"
                        />
                        <span>Mg</span>
                        <span className="mx-1 text-slate-500">+</span>
                        <input 
                          type="text" 
                          value={userCoefs.c2 || ''} 
                          onChange={(e) => setUserCoefs({ ...userCoefs, c2: e.target.value })}
                          className="w-8 py-1 bg-slate-800 text-center rounded border border-slate-600 text-white font-mono font-bold"
                          placeholder="?"
                        />
                        <span>HCl</span>
                        <span className="mx-2 text-sky-400">→</span>
                        <input 
                          type="text" 
                          value={userCoefs.c3 || ''} 
                          onChange={(e) => setUserCoefs({ ...userCoefs, c3: e.target.value })}
                          className="w-8 py-1 bg-slate-800 text-center rounded border border-slate-600 text-white font-mono font-bold"
                          placeholder="?"
                        />
                        <span>MgCl₂</span>
                        <span className="mx-1 text-slate-500">+</span>
                        <input 
                          type="text" 
                          value={userCoefs.c4 || ''} 
                          onChange={(e) => setUserCoefs({ ...userCoefs, c4: e.target.value })}
                          className="w-8 py-1 bg-slate-800 text-center rounded border border-slate-600 text-white font-mono font-bold"
                          placeholder="?"
                        />
                        <span>H₂</span>
                      </div>
                    )}
                  </div>

                  <div className="p-3 bg-white rounded border border-slate-200 text-xs text-center text-slate-600 italic">
                    💡 <strong>Hint:</strong> {balancingEquations[activeEquationIndex].hint}
                  </div>

                  {/* Feedback bar */}
                  <div className={`p-3 rounded-lg text-center text-xs font-semibold ${
                    equationSuccess ? 'bg-emerald-50 text-emerald-800 border' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {equationFeedback}
                  </div>

                  {/* Control Row */}
                  <div className="flex gap-2">
                    {!equationSuccess ? (
                      <button
                        onClick={handleCheckEquation}
                        className="flex-1 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-lg text-xs tracking-wider transition-all cursor-pointer"
                      >
                        Verify Equation Coefficients
                      </button>
                    ) : (
                      <button
                        onClick={handleNextEquation}
                        className="flex-1 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-xs tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1"
                      >
                        Next Stoichiometric Formula <ArrowRight size={14} />
                      </button>
                    )}
                  </div>
                </div>
              )}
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
                  {langMode === 'malay' ? 'Markah Semasa:' : 'Current score:'} <strong className="text-sky-605 text-sm">{score}</strong>
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-sky-600 h-1.5 rounded-full transition-all duration-300" 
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
                        ? 'bg-sky-50 border-sky-500 text-sky-800 ring-1 ring-sky-500' 
                        : 'bg-rose-50 border-rose-500 text-rose-800 ring-1 ring-rose-500';
                    } else if (isCorrect) {
                      btnStyle = 'bg-sky-50 border-sky-500 text-sky-800';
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
                <div className="bg-sky-50 text-sky-950 border border-sky-200 p-4 rounded-xl text-xs space-y-1">
                  <span className="font-bold block text-sky-800">✓ {langMode === 'malay' ? 'Sebab & Kesimpulan Jawapan KSSM:' : 'Full SPM Explanatory Solution:'}</span>
                  <p className="leading-relaxed">{renderDLP(activeChapter.questions[currentQuestionIndex].solution)}</p>
                </div>
              )}

            </div>
          ) : (
            /* Finished quiz view */
            <div className="text-center py-10 space-y-6 max-w-md mx-auto">
              <div className="inline-flex justify-center items-center w-20 h-20 bg-sky-100 text-sky-600 rounded-full">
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
                <span className="text-xs font-medium text-sky-600 block mt-2">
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
                className="bg-sky-600 text-white hover:bg-sky-700 font-semibold px-6 py-2.5 rounded-lg text-sm transition-all shadow-sm cursor-pointer"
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
