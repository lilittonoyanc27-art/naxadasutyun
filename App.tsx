import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  Trophy, 
  RotateCcw, 
  ArrowRight,
  BrainCircuit,
  Star
} from 'lucide-react';

// --- Types ---

interface QuizQuestion {
  id: number;
  sentence: string; // e.g. "Yo ___ español."
  options: string[];
  correctAnswer: number;
  translationArm: string;
}

// --- Data ---

const VERB_QUIZ_DATA: QuizQuestion[] = [
  { id: 1, sentence: "Yo ___ español.", options: ["hablo", "hablas", "habla", "hablan"], correctAnswer: 0, translationArm: "Ես խոսում եմ իսպաներեն:" },
  { id: 2, sentence: "¿De dónde ___ tú?", options: ["soy", "eres", "es", "somos"], correctAnswer: 1, translationArm: "Որտեղի՞ց ես դու:" },
  { id: 3, sentence: "Nosotros ___ pizza.", options: ["como", "comes", "come", "comemos"], correctAnswer: 3, translationArm: "Մենք պիցցա ենք ուտում:" },
  { id: 4, sentence: "¿Dónde ___ el gato?", options: ["estoy", "estás", "está", "están"], correctAnswer: 2, translationArm: "Որտե՞ղ է կատուն:" },
  { id: 5, sentence: "Ella ___ en Madrid.", options: ["vivo", "vives", "vive", "vivimos"], correctAnswer: 2, translationArm: "Նա ապրում է Մադրիդում:" },
  { id: 6, sentence: "¿Adónde ___ ellos?", options: ["voy", "vas", "va", "van"], correctAnswer: 3, translationArm: "Ու՞ր են գնում նրանք:" },
  { id: 7, sentence: "Tú ___ agua.", options: ["bebo", "bebes", "bebe", "beben"], correctAnswer: 1, translationArm: "Դու ջուր ես խմում:" },
  { id: 8, sentence: "¿De dónde ___ el café?", options: ["soy", "eres", "es", "son"], correctAnswer: 2, translationArm: "Որտեղի՞ց է սուրճը:" },
  { id: 9, sentence: "Vosotros ___ cartas.", options: ["escribo", "escribes", "escribe", "escribís"], correctAnswer: 3, translationArm: "Դուք նամակներ եք գրում:" },
  { id: 10, sentence: "¿Dónde ___ mis llaves?", options: ["estoy", "estás", "está", "están"], correctAnswer: 3, translationArm: "Որտե՞ղ են իմ բանալիները:" },
  { id: 11, sentence: "Ellos ___ mucho.", options: ["estudio", "estudias", "estudia", "estudian"], correctAnswer: 3, translationArm: "Նրանք շատ են սովորում:" },
  { id: 12, sentence: "¿Adónde ___ tú ahora?", options: ["voy", "vas", "va", "vamos"], correctAnswer: 1, translationArm: "Ու՞ր ես գնում հիմա:" },
  { id: 13, sentence: "Usted ___ el periódico.", options: ["leo", "lees", "lee", "leemos"], correctAnswer: 2, translationArm: "Դուք (հարգ.) թերթ եք կարդում:" },
  { id: 14, sentence: "¿De dónde ___ ustedes?", options: ["soy", "eres", "es", "son"], correctAnswer: 3, translationArm: "Որտեղի՞ց եք դուք (հոգն. հարգ.):" },
  { id: 15, sentence: "Nosotros ___ en Armenia.", options: ["vivo", "vives", "vive", "vivimos"], correctAnswer: 3, translationArm: "Մենք ապրում ենք Հայաստանում:" },
  { id: 16, sentence: "¿Dónde ___ María?", options: ["estoy", "estás", "está", "están"], correctAnswer: 2, translationArm: "Որտե՞ղ է Մարիան:" },
  { id: 17, sentence: "Yo ___ una manzana.", options: ["como", "comes", "come", "comemos"], correctAnswer: 0, translationArm: "Ես խնձոր եմ ուտում:" },
  { id: 18, sentence: "¿Adónde ___ nosotros?", options: ["voy", "vas", "va", "vamos"], correctAnswer: 3, translationArm: "Ու՞ր ենք գնում մենք:" },
  { id: 19, sentence: "Tú ___ muy bien.", options: ["hablo", "hablas", "habla", "hablan"], correctAnswer: 1, translationArm: "Դու շատ լավ ես խոսում:" },
  { id: 20, sentence: "¿De dónde ___ ella?", options: ["soy", "eres", "es", "son"], correctAnswer: 2, translationArm: "Որտեղի՞ց է նա:" }
];

export default function App() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = VERB_QUIZ_DATA[currentIdx];
  const progress = ((currentIdx + 1) / VERB_QUIZ_DATA.length) * 100;

  const handleOptionClick = (idx: number) => {
    if (selectedOption !== null) return;
    
    setSelectedOption(idx);
    const correct = idx === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    if (correct) setScore(prev => prev + 1);
  };

  const nextQuestion = () => {
    if (currentIdx < VERB_QUIZ_DATA.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      setShowResults(true);
    }
  };

  const resetQuiz = () => {
    setCurrentIdx(0);
    setScore(0);
    setSelectedOption(null);
    setIsCorrect(null);
    setShowResults(false);
  };

  return (
    <div className="min-h-screen bg-[#1e40af] bg-gradient-to-b from-[#1e40af] to-[#3b82f6] flex flex-col font-sans text-white overflow-hidden">
      {/* Header */}
      <header className="p-6 flex flex-col gap-4 max-w-2xl mx-auto w-full z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-black tracking-tighter uppercase">Spanish Grammar Quiz</h1>
          </div>
          <div className="text-sm font-bold bg-white/20 px-4 py-2 rounded-full border border-white/30">
            {currentIdx + 1} / {VERB_QUIZ_DATA.length}
          </div>
        </div>
        
        <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-200 to-white shadow-[0_0_15px_rgba(255,255,255,0.6)]"
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-4 max-w-2xl mx-auto w-full overflow-y-auto custom-scrollbar relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-400/20 blur-[120px] rounded-full -z-10" />

        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div
              key={currentIdx}
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 120 }}
              className="w-full"
            >
              <div className="bg-white/10 backdrop-blur-xl rounded-[40px] p-8 border border-white/20 shadow-2xl flex flex-col gap-8">
                
                {/* Question Sentence */}
                <div className="text-center space-y-4">
                  <span className="text-xs font-black uppercase tracking-[0.2em] text-blue-200">Լրացրեք բացթողումը</span>
                  <h2 className="text-3xl sm:text-4xl font-black leading-tight">
                    {currentQuestion.sentence.split('___').map((part, i, arr) => (
                      <React.Fragment key={i}>
                        {part}
                        {i < arr.length - 1 && (
                          <span className={`inline-block min-w-[100px] border-b-4 mx-2 text-center transition-colors ${
                            isCorrect === true ? 'text-green-400 border-green-400' : 
                            isCorrect === false ? 'text-red-400 border-red-400' : 
                            'text-white/30 border-white/30'
                          }`}>
                            {selectedOption !== null ? currentQuestion.options[selectedOption] : '...'}
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </h2>
                </div>

                {/* Options Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentQuestion.options.map((option, i) => {
                    const isSelected = selectedOption === i;
                    const isCorrectOption = i === currentQuestion.correctAnswer;
                    
                    let btnClass = "bg-white/10 hover:bg-white/20 border-white/10 text-white";
                    if (selectedOption !== null) {
                      if (isCorrectOption) {
                        btnClass = "bg-green-500/40 border-green-500 text-white shadow-[0_0_20px_rgba(34,197,94,0.3)]";
                      } else if (isSelected) {
                        btnClass = "bg-red-500/40 border-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.3)]";
                      } else {
                        btnClass = "bg-white/5 border-white/5 opacity-30 text-white/50";
                      }
                    }

                    return (
                      <button
                        key={i}
                        onClick={() => handleOptionClick(i)}
                        disabled={selectedOption !== null}
                        className={`p-5 rounded-2xl border-2 font-black text-xl transition-all active:scale-95 flex items-center justify-between ${btnClass}`}
                      >
                        {option}
                        {selectedOption !== null && isCorrectOption && <CheckCircle2 className="w-6 h-6" />}
                        {selectedOption !== null && isSelected && !isCorrectOption && <XCircle className="w-6 h-6" />}
                      </button>
                    );
                  })}
                </div>

                {/* Feedback Area */}
                <AnimatePresence>
                  {isCorrect !== null && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      className="flex flex-col gap-4"
                    >
                      <div className={`p-4 rounded-2xl flex flex-col gap-1 ${
                        isCorrect ? 'bg-green-500/20 text-green-300 border border-green-500/30' : 'bg-red-500/20 text-red-300 border border-red-500/30'
                      }`}>
                        <div className="flex items-center gap-2 font-black">
                          {isCorrect ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                          {isCorrect ? 'Ճիշտ է:' : 'Սխալ է:'}
                        </div>
                        <p className="text-sm opacity-80 font-medium">{currentQuestion.translationArm}</p>
                      </div>
                      
                      <button
                        onClick={nextQuestion}
                        className="w-full py-5 bg-white text-[#1e40af] rounded-2xl font-black text-xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
                      >
                        {currentIdx === VERB_QUIZ_DATA.length - 1 ? 'Արդյունքներ' : 'Հաջորդը'}
                        <ArrowRight className="w-6 h-6" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white/10 backdrop-blur-xl rounded-[40px] p-12 border border-white/20 shadow-2xl text-center w-full"
            >
              <div className="relative inline-block mb-8">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-[#1e40af] shadow-2xl">
                  <Trophy className="w-12 h-12" />
                </div>
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-2 border-2 border-dashed border-white/30 rounded-full"
                />
              </div>

              <h2 className="text-4xl font-black mb-4">Թեստն ավարտվեց:</h2>
              <div className="flex items-center justify-center gap-2 mb-10">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-6 h-6 ${i < Math.round((score/20)*5) ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'}`} />
                ))}
              </div>

              <p className="text-xl text-blue-100 mb-10">
                Դուք հավաքեցիք <span className="text-white font-black text-3xl">{score}</span> միավոր {VERB_QUIZ_DATA.length}-ից:
              </p>
              
              <button
                onClick={resetQuiz}
                className="w-full py-5 bg-white text-[#1e40af] rounded-[24px] font-black text-xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-6 h-6" />
                Կրկնել թեստը
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-white/40 text-xs font-bold tracking-widest uppercase">
        Իսպաներենի Քերականության Թեստ • Gramática Española
      </footer>
    </div>
  );
}
