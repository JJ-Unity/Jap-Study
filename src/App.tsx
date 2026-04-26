import { useState, useRef, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  RefreshCw, 
  CheckCircle2, 
  XCircle, 
  Home as HomeIcon,
  Sparkles,
  Zap,
  GraduationCap
} from 'lucide-react';
import { KATAKANA_DATA } from './data/katakana';
import { VOCAB_DATA } from './data/vocabulary';
import { KANJI_DATA } from './data/kanji';

type MainMode = 'home' | 'katakana' | 'vocabulary' | 'kanji';
type AppState = 'setup' | 'quiz' | 'result';

interface QuizResult {
  question: string;
  answer: string;
  userAnswer: string;
  isCorrect: boolean;
  extraInfo?: string;
}

export default function App() {
  const [mainMode, setMainMode] = useState<MainMode>('home');
  const [view, setView] = useState<AppState>('setup');
  const [selectedKatakanaGroups, setSelectedKatakanaGroups] = useState<Set<string>>(new Set(['basic']));
  const [selectedKanjiGroups, setSelectedKanjiGroups] = useState<Set<string>>(new Set(['Numbers']));
  const [selectedVocabGroups, setSelectedVocabGroups] = useState<Set<string>>(new Set(['Greetings']));
  const [quizList, setQuizList] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [results, setResults] = useState<QuizResult[]>([]);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'incorrect'>('none');
  
  const inputRef = useRef<HTMLInputElement>(null);

  const katakanaGroups = [
    { id: 'basic', name: 'Basic', count: KATAKANA_DATA.filter(c => c.group === 'basic').length },
    { id: 'dakuon', name: 'Dakuon', count: KATAKANA_DATA.filter(c => c.group === 'dakuon').length },
    { id: 'handakuon', name: 'Handakuon', count: KATAKANA_DATA.filter(c => c.group === 'handakuon').length },
    { id: 'combination', name: 'Combinations', count: KATAKANA_DATA.filter(c => c.group === 'combination').length },
  ];

  const kanjiGroups = Array.from(new Set(KANJI_DATA.map(k => k.category))).map(cat => ({
    id: cat,
    name: cat,
    count: KANJI_DATA.filter(k => k.category === cat).length
  }));

  const vocabGroups = Array.from(new Set(VOCAB_DATA.map(v => v.category))).map(cat => ({
    id: cat,
    name: cat,
    count: VOCAB_DATA.filter(v => v.category === cat).length
  }));

  const startQuiz = () => {
    let pool: any[] = [];
    if (mainMode === 'katakana') {
      pool = KATAKANA_DATA.filter(c => selectedKatakanaGroups.has(c.group));
    } else if (mainMode === 'vocabulary') {
      pool = VOCAB_DATA.filter(v => selectedVocabGroups.has(v.category));
    } else if (mainMode === 'kanji') {
      pool = KANJI_DATA.filter(k => selectedKanjiGroups.has(k.category));
    }

    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    setQuizList(shuffled);
    setCurrentIndex(0);
    setResults([]);
    setUserAnswer('');
    setFeedback('none');
    setView('quiz');
  };

  const currentTask = quizList[currentIndex];

  const handleAnswerSubmit = (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (feedback !== 'none' || !currentTask) return;

    let correctAnswer = '';
    let questionText = '';
    let extra = '';

    if (mainMode === 'katakana') {
      correctAnswer = currentTask.romaji;
      questionText = currentTask.char;
    } else if (mainMode === 'vocabulary') {
      correctAnswer = currentTask.meaning;
      questionText = currentTask.word;
      extra = currentTask.reading;
    } else if (mainMode === 'kanji') {
      correctAnswer = currentTask.meaning;
      questionText = currentTask.char;
      extra = `${currentTask.onyomi} / ${currentTask.kunyomi}`;
    }

    const isCorrect = userAnswer.toLowerCase().trim() === correctAnswer.toLowerCase();
    
    setResults(prev => [...prev, {
      question: questionText,
      answer: correctAnswer,
      userAnswer,
      isCorrect,
      extraInfo: extra
    }]);

    setFeedback(isCorrect ? 'correct' : 'incorrect');
  };

  const proceedToNext = () => {
    if (feedback === 'none') return;

    if (currentIndex < quizList.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setUserAnswer('');
      setFeedback('none');
    } else {
      setView('result');
    }
  };

  useEffect(() => {
    if (view === 'quiz' && feedback === 'none') {
      inputRef.current?.focus();
    }
  }, [view, currentIndex, feedback]);

  const score = results.filter(r => r.isCorrect).length;
  const progress = quizList.length > 0 ? (currentIndex / quizList.length) * 100 : 0;

  const currentQuestionLabel = () => {
    if (!currentTask) return '';
    if (mainMode === 'katakana') return currentTask.char;
    if (mainMode === 'vocabulary') return currentTask.word;
    if (mainMode === 'kanji') return currentTask.char;
    return '';
  };

  const currentAnswerLabel = () => {
    if (!currentTask) return '';
    if (mainMode === 'katakana') return currentTask.romaji;
    if (mainMode === 'vocabulary') return currentTask.meaning;
    if (mainMode === 'kanji') return currentTask.meaning;
    return '';
  };

  return (
    <div className="min-h-screen bg-[#FFD93D] text-[#2D334A] font-sans selection:bg-[#FF6B6B] selection:text-white pb-20">
      <div className="max-w-[1024px] mx-auto px-4 md:px-6 py-6 md:py-10">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-center mb-8 md:mb-12 gap-6">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => { setMainMode('home'); setView('setup'); }}>
            <div className="w-14 h-14 md:w-16 md:h-16 bg-[#FF6B6B] rounded-2xl flex items-center justify-center shadow-lg transform rotate-3 border-4 border-white">
              <span className="text-white text-3xl font-black">あ</span>
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight text-[#2D334A]">MASTER JJAP</h1>
              <p className="text-xs md:text-sm font-bold opacity-70 uppercase tracking-widest leading-none">
                {mainMode === 'home' ? 'Master Japanese' : `${mainMode.toUpperCase()} MASTERY`}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {mainMode !== 'home' && (
               <button 
                onClick={() => { setMainMode('home'); setView('setup'); }}
                className="bg-white rounded-full px-5 py-2 md:px-6 md:py-3 flex items-center gap-3 shadow-md hover:translate-y-[-2px] transition-transform font-black text-xs md:text-sm border-b-4 border-gray-100"
              >
                <HomeIcon className="w-4 h-4" /> MENU
              </button>
            )}
            <div className="bg-white rounded-full px-5 py-2 md:px-6 md:py-3 flex items-center gap-3 shadow-md">
              <span className="text-xl md:text-2xl">🔥</span>
              <span className="font-black text-lg md:text-xl">14 DAY</span>
            </div>
          </div>
        </header>

        <main>
          <AnimatePresence mode="wait">
            {mainMode === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
              >
                {[
                  { id: 'katakana', name: 'KATAKANA', desc: 'Master symbols', icon: <Zap className="w-8 h-8"/>, color: '#FF6B6B' },
                  { id: 'vocabulary', name: 'VOCABULARY', desc: 'Daily words', icon: <Sparkles className="w-8 h-8"/>, color: '#4D96FF' },
                  { id: 'kanji', name: 'KANJI', desc: 'Meaningful art', icon: <GraduationCap className="w-8 h-8"/>, color: '#6BCB77' }
                ].map(m => (
                  <button
                    key={m.id}
                    onClick={() => { setMainMode(m.id as MainMode); setView('setup'); }}
                    className="bg-white rounded-[40px] p-8 md:p-10 flex flex-col items-center text-center shadow-[0_15px_0_rgba(0,0,0,0.08)] hover:shadow-[0_10px_0_rgba(0,0,0,0.08)] hover:translate-y-[5px] transition-all border-8 border-white group"
                  >
                    <div 
                      className="w-16 h-16 md:w-20 md:h-20 rounded-[24px] md:rounded-[28px] flex items-center justify-center mb-6 text-white transform group-hover:scale-110 transition-transform shadow-lg"
                      style={{ backgroundColor: m.color }}
                    >
                      {m.icon}
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black mb-2">{m.name}</h2>
                    <p className="text-xs font-bold opacity-50 uppercase tracking-widest">{m.desc}</p>
                    <div className="mt-8 w-full py-4 rounded-2xl bg-[#F0F3FF] font-black text-[10px] md:text-xs tracking-widest group-hover:bg-[#2D334A] group-hover:text-white transition-colors">
                      SELECT MODE
                    </div>
                  </button>
                ))}
              </motion.div>
            )}

            {mainMode !== 'home' && view === 'setup' && (
              <motion.div
                key="setup"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-2xl mx-auto space-y-10"
              >
                <div className="bg-white rounded-[40px] p-8 md:p-10 shadow-[0_20px_0_rgba(0,0,0,0.1)] border-8 border-white">
                  <h2 className="text-2xl md:text-3xl font-black mb-6 md:mb-8 text-center uppercase tracking-tighter italic underline decoration-[#FF6B6B] decoration-4 underline-offset-4">
                    {mainMode.toUpperCase()} CATEGORIES
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                    {(mainMode === 'katakana' ? katakanaGroups : mainMode === 'kanji' ? kanjiGroups : vocabGroups).map(group => {
                      const isSelected = 
                        mainMode === 'katakana' ? selectedKatakanaGroups.has(group.id) :
                        mainMode === 'kanji' ? selectedKanjiGroups.has(group.id) :
                        selectedVocabGroups.has(group.id);

                      const toggle = () => {
                        if (mainMode === 'katakana') {
                          const next = new Set(selectedKatakanaGroups);
                          if (next.has(group.id)) { if (next.size > 1) next.delete(group.id); } else { next.add(group.id); }
                          setSelectedKatakanaGroups(next);
                        } else if (mainMode === 'kanji') {
                          const next = new Set(selectedKanjiGroups);
                          if (next.has(group.id)) { if (next.size > 1) next.delete(group.id); } else { next.add(group.id); }
                          setSelectedKanjiGroups(next);
                        } else if (mainMode === 'vocabulary') {
                          const next = new Set(selectedVocabGroups);
                          if (next.has(group.id)) { if (next.size > 1) next.delete(group.id); } else { next.add(group.id); }
                          setSelectedVocabGroups(next);
                        }
                      };

                      return (
                        <button
                          key={group.id}
                          onClick={toggle}
                          className={`flex items-center justify-between p-4 md:p-5 rounded-3xl border-4 transition-all text-left ${
                            isSelected
                              ? 'bg-[#F0F3FF] border-[#4D96FF] shadow-sm'
                              : 'bg-white border-[#EAE8E4] opacity-70 hover:opacity-100 hover:border-[#4D96FF]/30'
                          }`}
                        >
                          <span className="font-black text-sm md:text-base pr-2">{group.name}</span>
                          <span className="bg-[#2D334A] text-[#FFD93D] px-2 py-0.5 rounded-full text-[10px] font-black shadow-sm shrink-0">{group.count}</span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={startQuiz}
                    className="w-full mt-10 bg-[#2D334A] text-[#FFD93D] py-6 md:py-8 rounded-[32px] font-black text-xl md:text-2xl tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all border-b-8 border-black shadow-xl uppercase flex items-center justify-center gap-4"
                  >
                    START SESSION <Zap className="w-6 h-6"/>
                  </button>
                </div>
              </motion.div>
            )}

            {view === 'quiz' && currentTask && (
              <motion.div
                key="quiz"
                className="grid grid-cols-12 gap-8 md:gap-10"
              >
                {/* Main Card */}
                <div className="col-span-12 md:col-span-8 bg-white rounded-[40px] shadow-[0_20px_0_rgba(0,0,0,0.08)] p-8 md:p-12 flex flex-col items-center justify-center relative border-8 border-white min-h-[450px] md:min-h-[500px]">
                  <div className="absolute top-8 left-10 flex items-center gap-2">
                    <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-[#6BCB77] animate-pulse"></div>
                    <span className="font-bold text-[10px] md:text-sm uppercase opacity-50 tracking-widest">Question {currentIndex + 1} of {quizList.length}</span>
                  </div>
                  
                  <div className="mb-8 md:mb-12 text-[#FF6B6B]">
                    <AnimatePresence mode="popLayout">
                      <motion.span
                        key={currentQuestionLabel()}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.5 }}
                        className={`font-black leading-none select-none tracking-tighter block text-center ${
                          mainMode === 'vocabulary' ? 'text-6xl md:text-8xl' : 'text-[120px] md:text-[180px]'
                        }`}
                      >
                        {currentQuestionLabel()}
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  <form onSubmit={handleAnswerSubmit} className="w-full max-w-md">
                    <input
                      ref={inputRef}
                      type="text"
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      disabled={feedback !== 'none'}
                      placeholder="Type answer..."
                      className="w-full bg-[#F0F3FF] border-b-8 border-gray-200 rounded-3xl py-6 md:py-8 px-6 md:px-10 text-2xl md:text-4xl font-black text-center focus:outline-none focus:bg-[#4D96FF] focus:text-white transition-all placeholder:text-[#2D334A]/20 placeholder:text-xl md:text-2xl shadow-inner uppercase"
                      autoFocus
                      autoComplete="off"
                    />
                  </form>

                  <AnimatePresence>
                    {feedback !== 'none' && (
                      <motion.div
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={proceedToNext}
                        className={`absolute inset-0 flex flex-col items-center justify-center rounded-[32px] z-20 cursor-pointer ${
                          feedback === 'correct' ? 'bg-[#6BCB77]/95' : 'bg-[#FF6B6B]/95'
                        } text-white p-6 md:p-10 text-center shadow-inner`}
                      >
                         <div className="absolute bottom-4 left-0 w-full text-center animate-pulse opacity-60">
                           <p className="text-[10px] md:text-sm font-black uppercase tracking-[0.2em]">Click anywhere to continue</p>
                         </div>
                         {feedback === 'correct' ? (
                           <motion.div initial={{ y: 20 }} animate={{ y: 0 }} className="space-y-4">
                              <CheckCircle2 className="w-20 h-20 md:w-24 md:h-24 mx-auto" />
                              <h3 className="text-5xl md:text-6xl font-black uppercase italic tracking-tighter">BOOM!</h3>
                              <p className="text-xl md:text-2xl font-bold opacity-80">{currentAnswerLabel().toUpperCase()}</p>
                           </motion.div>
                         ) : (
                           <motion.div initial={{ y: 20 }} animate={{ y: 0 }} className="space-y-4">
                              <XCircle className="w-20 h-20 md:w-24 md:h-24 mx-auto" />
                              <h3 className="text-5xl md:text-6xl font-black uppercase italic tracking-tighter">OOF!</h3>
                              <p className="text-xs font-black opacity-80 uppercase tracking-widest mb-1 md:mb-2">CORRECT WAS:</p>
                              <p className="text-4xl md:text-5xl font-black underline decoration-4 underline-offset-8">{currentAnswerLabel().toUpperCase()}</p>
                           </motion.div>
                         )}

                         {mainMode === 'kanji' && currentTask.examples && (
                            <motion.div 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.3 }}
                              className="mt-6 space-y-3 text-left w-full max-w-md mx-auto overflow-y-auto max-h-[150px] md:max-h-[200px] pr-2 custom-scrollbar"
                            >
                              {currentTask.examples.map((ex: any, idx: number) => (
                                <div key={idx} className="bg-black/10 p-3 rounded-xl border border-white/20">
                                  <p className="text-lg md:text-xl font-bold leading-tight">{ex.jp}</p>
                                  <p className="text-xs md:text-sm font-medium opacity-80 mb-1">{ex.romaji}</p>
                                  <p className="text-xs md:text-sm italic opacity-90">{ex.en}</p>
                                </div>
                              ))}
                            </motion.div>
                          )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Sidebar Stats */}
                <div className="col-span-12 md:col-span-4 flex flex-col gap-6">
                  <div className="bg-[#4D96FF] rounded-[32px] p-6 md:p-8 text-white shadow-lg border-b-8 border-blue-700">
                    <h3 className="text-lg md:text-xl font-black mb-4 uppercase tracking-wider">PROGRESS</h3>
                    <div className="relative w-full h-4 bg-white/20 rounded-full mb-4">
                      <motion.div 
                        className="absolute top-0 left-0 h-full bg-white rounded-full shadow-sm"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                      />
                    </div>
                    <p className="text-4xl md:text-5xl font-black italic tracking-tighter">{Math.round(progress)}%</p>
                    <p className="text-xs font-bold opacity-80 uppercase tracking-widest mt-1">{currentIndex} / {quizList.length} DONE</p>
                  </div>

                  <div className="bg-[#6BCB77] rounded-[32px] p-6 md:p-8 text-white flex-1 shadow-lg border-b-8 border-green-700 min-h-[250px] md:min-h-[300px]">
                    <h3 className="text-lg md:text-xl font-black mb-6 uppercase tracking-wider">CORRECT: {score}</h3>
                    <div className="grid grid-cols-4 gap-2 md:gap-3">
                      {results.slice(-12).map((r, i) => (
                        <div 
                          key={i} 
                          className={`w-full aspect-square rounded-xl md:rounded-2xl flex items-center justify-center font-black text-lg md:text-xl shadow-md border-2 ${
                            r.isCorrect ? 'bg-white/20 border-white/20' : 'bg-[#FF6B6B] border-white'
                          }`}
                        >
                          {r.question}
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 pt-4 border-t border-white/20">
                       <p className="font-black italic text-xl md:text-2xl animate-bounce">KEEP AT IT!</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {view === 'result' && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-2xl mx-auto bg-white rounded-[40px] p-8 md:p-12 shadow-[0_30px_0_rgba(0,0,0,0.1)] border-8 border-white text-center"
              >
                <div className="w-24 h-24 md:w-32 md:h-32 bg-[#FFD93D] rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl border-8 border-white transform rotate-6">
                  <Trophy className="w-12 h-12 md:w-16 md:h-16 text-[#2D334A]" />
                </div>
                
                <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter italic uppercase">Goal Reached!</h2>
                <p className="text-lg font-bold opacity-50 uppercase tracking-[0.2em] mb-10 md:mb-12">Session Summary</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-10 md:mb-12">
                   <div className="bg-[#F0F3FF] p-8 md:p-10 rounded-[32px] border-b-8 border-gray-100">
                      <p className="text-xs font-black text-[#4D96FF] tracking-widest uppercase mb-2">ACCURACY</p>
                      <p className="text-5xl md:text-6xl font-black italic">{quizList.length > 0 ? Math.round((score / quizList.length) * 100) : 0}%</p>
                   </div>
                   <div className="bg-[#E6FFEA] p-8 md:p-10 rounded-[32px] border-b-8 border-gray-100">
                      <p className="text-xs font-black text-[#6BCB77] tracking-widest uppercase mb-2">SCORE</p>
                      <p className="text-5xl md:text-6xl font-black italic">{score}/{quizList.length}</p>
                   </div>
                </div>

                <div className="flex flex-col md:flex-row gap-4">
                  <button
                    onClick={startQuiz}
                    className="flex-1 bg-[#4D96FF] text-white py-6 md:py-8 rounded-[32px] font-black text-xl md:text-2xl tracking-widest border-b-8 border-blue-700 shadow-lg hover:translate-y-[2px] transition-all flex items-center justify-center gap-3 uppercase"
                  >
                    <RefreshCw className="w-6 h-6" /> RETRY
                  </button>
                  <button
                    onClick={() => { setMainMode('home'); setView('setup'); }}
                    className="flex-1 bg-[#2D334A] text-[#FFD93D] py-6 md:py-8 rounded-[32px] font-black text-xl md:text-2xl tracking-widest border-b-8 border-black shadow-lg hover:translate-y-[2px] transition-all flex items-center justify-center gap-3 uppercase"
                  >
                    <HomeIcon className="w-6 h-6" /> MENU
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="mt-12 md:mt-16 text-center text-[#2D334A]/30 font-black italic text-lg md:text-xl uppercase tracking-[0.3em]">
          Popping blocks, learning Nihongo!
        </footer>
      </div>
    </div>
  );
}
