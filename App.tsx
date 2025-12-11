import React, { useState } from 'react';
import { generateExam, evaluateExam, getRealExam, solveExam } from './services/geminiService';
import ExamView from './components/ExamView';
import FeedbackView from './components/FeedbackView';
import { ExamData, ExamFeedback, UserAnswers } from './types';
import { BrainCircuit, Loader2, ShieldCheck, FileText, BookOpenCheck } from 'lucide-react';

const App: React.FC = () => {
  const [exam, setExam] = useState<ExamData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<ExamFeedback | null>(null);
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [loadingText, setLoadingText] = useState<string>("Cargando...");

  const handleGenerateRandom = async () => {
    setLoading(true);
    setLoadingText("Generando Examen Aleatorio con IA...");
    setExam(null);
    setFeedback(null);
    try {
      const newExam = await generateExam();
      setExam(newExam);
    } catch (error) {
      alert("Error generating exam. Please check your API configuration and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePracticeReal = () => {
    setExam(null);
    setFeedback(null);
    const realExam = getRealExam();
    setExam(realExam);
  };

  const handleViewSolution = async () => {
    setLoading(true);
    setLoadingText("Generando Solucionario con IA...");
    setExam(null);
    setFeedback(null);
    try {
      const realExam = getRealExam();
      setExam(realExam);
      const solution = await solveExam(realExam);
      setFeedback(solution);
    } catch (error) {
      alert("Error generating solution. Please try again.");
      setExam(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (answers: UserAnswers) => {
    if (!exam) return;
    setAnalyzing(true);
    try {
      const result = await evaluateExam(exam, answers);
      setFeedback(result);
    } catch (error) {
      alert("Error evaluating exam. Please try again.");
    } finally {
      setAnalyzing(false);
    }
  };

  const resetApp = () => {
    setExam(null);
    setFeedback(null);
  };

  // Welcome Screen
  if (!exam && !loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
        <div className="bg-white max-w-2xl w-full rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-blue-600 p-8 text-center">
            <ShieldCheck className="w-20 h-20 text-white mx-auto mb-4 opacity-90" />
            <h1 className="text-3xl font-bold text-white mb-2">Auditoría de TI - UNMSM</h1>
            <p className="text-blue-100">Simulador de Examen Final & Entrenador IA</p>
          </div>
          <div className="p-10 space-y-6">
            <div className="space-y-4 text-slate-600 mb-8">
              <h3 className="font-bold text-slate-800 text-lg">Seleccione el modo de estudio:</h3>
              <ul className="grid gap-4 md:grid-cols-1">
                 <li className="flex items-start gap-3">
                   <div className="bg-blue-100 p-2 rounded-lg text-blue-600"><BrainCircuit size={20}/></div>
                   <div>
                     <span className="font-bold text-slate-900 block">Modo Generativo</span>
                     <span className="text-sm">Preguntas aleatorias nuevas cada vez.</span>
                   </div>
                 </li>
                 <li className="flex items-start gap-3">
                   <div className="bg-green-100 p-2 rounded-lg text-green-600"><FileText size={20}/></div>
                   <div>
                     <span className="font-bold text-slate-900 block">Practicar Examen Real</span>
                     <span className="text-sm">Resuelve el examen oficial 2025-II del PDF.</span>
                   </div>
                 </li>
                 <li className="flex items-start gap-3">
                   <div className="bg-purple-100 p-2 rounded-lg text-purple-600"><BookOpenCheck size={20}/></div>
                   <div>
                     <span className="font-bold text-slate-900 block">Ver Solucionario</span>
                     <span className="text-sm">Estudia las respuestas correctas y modelos ideales.</span>
                   </div>
                 </li>
              </ul>
            </div>
            
            <div className="grid gap-4">
              <button 
                onClick={handleGenerateRandom}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-transform hover:scale-[1.01] shadow-lg"
              >
                <BrainCircuit className="w-5 h-5" />
                Generar Examen Aleatorio
              </button>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button 
                  onClick={handlePracticeReal}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-transform hover:scale-[1.01] shadow-md"
                >
                  <FileText className="w-5 h-5" />
                  Practicar Examen Real
                </button>
                <button 
                  onClick={handleViewSolution}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-transform hover:scale-[1.01] shadow-md"
                >
                  <BookOpenCheck className="w-5 h-5" />
                  Ver Solucionario
                </button>
              </div>
            </div>

            <p className="text-center text-xs text-slate-400 mt-4">
              Powered by Google Gemini 2.5 Flash
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Loading Screen
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center space-y-6">
        <Loader2 className="w-16 h-16 text-blue-600 animate-spin" />
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-800">{loadingText}</h2>
          <p className="text-slate-500 mt-2">Por favor espere un momento.</p>
        </div>
      </div>
    );
  }

  // Feedback Screen (Result or Solution View)
  if (feedback && exam) {
    return (
      <div className="min-h-screen bg-slate-100 p-4 md:p-8">
        <FeedbackView feedback={feedback} exam={exam} onRetry={resetApp} />
      </div>
    );
  }

  // Exam Taking Screen
  if (exam) {
    return (
      <div className="min-h-screen bg-slate-100 p-4 md:p-8">
        <ExamView exam={exam} onSubmit={handleSubmit} isSubmitting={analyzing} />
      </div>
    );
  }

  return null;
};

export default App;
