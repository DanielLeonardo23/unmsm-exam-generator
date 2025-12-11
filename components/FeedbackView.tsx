import React from 'react';
import { ExamFeedback, ExamData } from '../types';
import { AlertCircle, CheckCircle, XCircle, Award, RefreshCcw, Building2 } from 'lucide-react';
import { getOptionLetter } from './ExamView';

interface FeedbackViewProps {
  feedback: ExamFeedback;
  exam: ExamData;
  onRetry: () => void;
}

const FeedbackView: React.FC<FeedbackViewProps> = ({ feedback, exam, onRetry }) => {
  const getScoreColor = (score: number, max: number) => {
    const percentage = score / max;
    if (percentage >= 0.8) return 'text-green-600';
    if (percentage >= 0.5) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Score Card */}
      <div className="bg-white rounded-xl shadow-xl overflow-hidden">
        <div className="bg-slate-900 text-white p-8 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500"></div>
          <Award className="mx-auto h-16 w-16 text-yellow-400 mb-4" />
          <h1 className="text-3xl font-bold mb-2">Resultados del Examen</h1>
          <div className="flex justify-center items-end gap-2 mt-4">
            <span className={`text-6xl font-black ${getScoreColor(feedback.totalScore, feedback.maxTotalScore)}`}>
              {feedback.totalScore}
            </span>
            <span className="text-2xl text-slate-400 font-medium mb-2">/ {feedback.maxTotalScore}</span>
          </div>
          <div className="flex justify-center gap-8 mt-6 text-sm">
            <div className="bg-slate-800 px-4 py-2 rounded">
              <span className="block text-slate-400">Parte 1 (MC)</span>
              <span className="font-bold text-xl">{feedback.part1Score}/12</span>
            </div>
            <div className="bg-slate-800 px-4 py-2 rounded">
              <span className="block text-slate-400">Parte 2 (Caso)</span>
              <span className="font-bold text-xl">{feedback.part2Score}/8</span>
            </div>
          </div>
        </div>
        <div className="p-8">
          <h3 className="font-bold text-slate-800 mb-2">Retroalimentación General:</h3>
          <p className="text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-lg border border-slate-200">
            {feedback.generalFeedback}
          </p>
        </div>
      </div>

      {/* Part 1 Feedback */}
      <div className="bg-white rounded-xl shadow p-8">
        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <AlertCircle className="text-blue-600" />
          Revisión Parte 1: Opción Múltiple
        </h2>
        <div className="grid gap-8 md:grid-cols-1">
          {exam.part1.map(q => {
             const fb = feedback.details[q.id];
             if (!fb) return null;
             
             // Fallback if index missing: try to match text (legacy) or default to -1
             const correctIndex = fb.correctOptionIndex !== undefined ? fb.correctOptionIndex : -1;

             return (
               <div key={q.id} className="border border-slate-200 rounded-lg overflow-hidden">
                 {/* Header with Result */}
                 <div className={`px-6 py-4 flex justify-between items-center ${fb.isCorrect ? 'bg-green-50' : 'bg-red-50'}`}>
                    <span className="font-bold text-slate-700">Pregunta {q.id}</span>
                    {fb.isCorrect ? (
                      <span className="flex items-center gap-1 text-sm font-bold text-green-700 bg-green-200 px-3 py-1 rounded-full">
                        <CheckCircle size={14}/> CORRECTO
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-sm font-bold text-red-700 bg-red-200 px-3 py-1 rounded-full">
                        <XCircle size={14}/> INCORRECTO
                      </span>
                    )}
                 </div>

                 <div className="p-6">
                   {/* Full Question Text */}
                   <p className="text-lg font-medium text-slate-900 mb-4">{q.text}</p>
                   
                   {/* Options List */}
                   <div className="space-y-2 mb-6">
                     {q.options.map((opt, idx) => {
                       const letter = getOptionLetter(q.id, idx);
                       const isCorrectOption = idx === correctIndex;
                       
                       let rowClass = "border-slate-100 bg-slate-50 text-slate-500";
                       if (isCorrectOption) {
                         rowClass = "border-green-200 bg-green-100 text-green-900 font-semibold ring-1 ring-green-500";
                       }
                       
                       return (
                         <div key={idx} className={`p-3 rounded border flex items-start gap-3 ${rowClass}`}>
                           <span className="font-mono font-bold w-8">{letter})</span>
                           <span>{opt}</span>
                           {isCorrectOption && <CheckCircle className="ml-auto text-green-600 w-5 h-5" />}
                         </div>
                       );
                     })}
                   </div>

                   {/* Technical Explanation */}
                   <div className="mt-4 bg-slate-50 p-4 rounded border border-slate-200 text-sm">
                      <h4 className="font-bold text-slate-700 mb-2 uppercase text-xs tracking-wider">Explicación Técnica:</h4>
                      <div className="text-slate-700 whitespace-pre-wrap leading-relaxed">
                        {fb.feedback}
                      </div>
                   </div>
                 </div>
               </div>
             )
          })}
        </div>
      </div>

      {/* Part 2 Feedback */}
      <div className="bg-white rounded-xl shadow p-8">
        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <Building2 className="text-blue-600" />
          Revisión Parte 2: Caso Práctico
        </h2>
        <div className="space-y-8">
          {exam.part2.questions.map(q => {
            const fb = feedback.details[q.id];
            if (!fb) return null;
            return (
              <div key={q.id} className="border border-slate-200 rounded-lg overflow-hidden">
                 <div className="bg-slate-100 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                    <h3 className="font-bold text-slate-900">Pregunta {q.id}: {q.title}</h3>
                    <span className="bg-blue-600 text-white text-sm font-bold px-3 py-1 rounded-full shadow-sm">
                      {fb.score} / {fb.maxScore} pts
                    </span>
                 </div>
                 <div className="p-6">
                   <div className="mb-4 text-slate-600 italic border-b border-slate-100 pb-4">
                     {q.description}
                   </div>
                   <div className="bg-slate-50 p-6 rounded text-slate-800 text-sm whitespace-pre-wrap font-sans leading-relaxed border border-slate-200 shadow-inner">
                     <span className="font-bold block mb-4 text-blue-800 uppercase tracking-wide text-xs">Solución Oficial / Comentarios:</span>
                     {fb.feedback}
                   </div>
                 </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex justify-center pt-4">
        <button 
          onClick={onRetry}
          className="flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition shadow-xl hover:shadow-2xl"
        >
          <RefreshCcw />
          Volver al Inicio
        </button>
      </div>
    </div>
  );
};

export default FeedbackView;
