import React, { useState } from 'react';
import { ExamData, UserAnswers } from '../types';
import { CheckCircle2, Circle, Clock, Building2, MapPin } from 'lucide-react';

interface ExamViewProps {
  exam: ExamData;
  onSubmit: (answers: UserAnswers) => void;
  isSubmitting: boolean;
}

// Helper to generate exam-style letters (a, b, ..., z, aa, bb, ...)
export const getOptionLetter = (questionId: number, optionIndex: number): string => {
  const globalIndex = (questionId - 1) * 4 + optionIndex;
  
  // Single letters a-z
  if (globalIndex < 26) {
    return String.fromCharCode(97 + globalIndex);
  }
  
  // Double letters aa, bb, cc... (starting from index 26)
  const subIndex = globalIndex - 26;
  const char = String.fromCharCode(97 + subIndex);
  return `${char}${char}`;
};

const ExamView: React.FC<ExamViewProps> = ({ exam, onSubmit, isSubmitting }) => {
  const [answers, setAnswers] = useState<UserAnswers>({
    part1: {},
    part2: {}
  });

  const handleMcSelect = (qId: number, optionIdx: number) => {
    setAnswers(prev => ({
      ...prev,
      part1: { ...prev.part1, [qId]: optionIdx }
    }));
  };

  const handleTextChange = (qId: number, text: string) => {
    setAnswers(prev => ({
      ...prev,
      part2: { ...prev.part2, [qId]: text }
    }));
  };

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden min-h-screen flex flex-col">
      {/* Header simulating exam paper */}
      <header className="bg-slate-800 text-white p-8 border-b-4 border-yellow-500">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-bold font-serif tracking-wide mb-2">UNIVERSIDAD NACIONAL MAYOR DE SAN MARCOS</h1>
            <h2 className="text-lg font-light opacity-90">Facultad de Ingeniería de Sistemas e Informática</h2>
            <h3 className="text-xl font-semibold mt-4 text-yellow-400">Auditoría de Tecnologías de la Información</h3>
          </div>
          <div className="text-right text-sm font-mono opacity-80 space-y-1">
            <p>Semestre: {exam.meta.semester}</p>
            <p>Grupo: {exam.meta.group}</p>
            <p>Fecha: {exam.meta.date}</p>
          </div>
        </div>
        <div className="bg-slate-700/50 p-4 rounded-lg flex items-center justify-between">
          <span className="font-bold text-lg tracking-widest">{exam.meta.type}</span>
          <div className="flex items-center space-x-2">
            <Clock size={18} />
            <span>Duración: 90 min</span>
          </div>
        </div>
      </header>

      <div className="p-8 md:p-12 space-y-12 flex-grow">
        {/* Part 1 */}
        <section>
          <div className="border-b border-slate-200 pb-4 mb-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">PARTE 1: Preguntas de Opción Múltiple</h2>
            <p className="text-slate-500 italic">Seleccione la mejor alternativa. (12 puntos)</p>
          </div>

          <div className="space-y-8">
            {exam.part1.map((q, index) => (
              <div key={q.id} className="p-6 bg-slate-50 rounded-lg border border-slate-200 hover:border-blue-300 transition-colors">
                <div className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-slate-200 text-slate-700 font-bold rounded-full text-sm">
                    {index + 1}
                  </span>
                  <div className="w-full">
                    <p className="text-lg font-medium text-slate-900 mb-2">{q.text}</p>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-4">{q.topic}</p>
                    
                    <div className="space-y-3">
                      {q.options.map((opt, idx) => {
                        const isSelected = answers.part1[q.id] === idx;
                        const letter = getOptionLetter(q.id, idx);
                        return (
                          <label 
                            key={idx} 
                            className={`flex items-center gap-3 p-3 rounded cursor-pointer transition-all ${isSelected ? 'bg-blue-100 border-blue-500 ring-1 ring-blue-500' : 'bg-white border border-slate-200 hover:bg-slate-100'}`}
                          >
                            <input 
                              type="radio" 
                              name={`q-${q.id}`} 
                              value={idx} 
                              checked={isSelected}
                              onChange={() => handleMcSelect(q.id, idx)}
                              className="hidden"
                            />
                            {isSelected ? <CheckCircle2 className="text-blue-600 h-5 w-5 flex-shrink-0" /> : <Circle className="text-slate-300 h-5 w-5 flex-shrink-0" />}
                            <span className={`font-mono font-bold mr-2 ${isSelected ? 'text-blue-700' : 'text-slate-400'}`}>{letter})</span>
                            <span className={`${isSelected ? 'text-blue-900 font-medium' : 'text-slate-700'}`}>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Part 2 */}
        <section>
          <div className="border-b border-slate-200 pb-4 mb-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">PARTE 2: Caso Práctico Internacional</h2>
            <p className="text-slate-500 italic">Analice y responda detalladamente. (8 puntos)</p>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mb-8 text-sm md:text-base text-slate-800 shadow-sm">
            <h3 className="flex items-center gap-2 font-bold text-blue-900 mb-4 text-lg">
              <Building2 className="h-5 w-5" /> CONTEXTO DEL CASO
            </h3>
            <div className="prose prose-blue max-w-none space-y-4">
              <div className="whitespace-pre-line leading-relaxed">
                {exam.part2.context}
              </div>
              <div className="mt-4 pt-4 border-t border-blue-200 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-semibold text-blue-800">
                <div className="flex items-center gap-1"><MapPin size={14}/> PERÚ (HQ)</div>
                <div className="flex items-center gap-1"><MapPin size={14}/> RUSIA (SOC)</div>
                <div className="flex items-center gap-1"><MapPin size={14}/> UCRANIA (OT)</div>
                <div className="flex items-center gap-1"><MapPin size={14}/> CHINA (AI)</div>
              </div>
            </div>
          </div>

          <div className="space-y-12">
            {exam.part2.questions.map((q) => (
              <div key={q.id} className="space-y-4">
                 <div className="p-4 bg-slate-100 rounded border-l-4 border-slate-800">
                    <h4 className="font-bold text-lg text-slate-900">Pregunta {q.id}: {q.title}</h4>
                    <p className="text-slate-700 mt-1">{q.description}</p>
                 </div>
                 <textarea
                    value={answers.part2[q.id] || ''}
                    onChange={(e) => handleTextChange(q.id, e.target.value)}
                    placeholder="Escriba su respuesta detallada aquí..."
                    className="w-full h-64 p-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-sans text-slate-700 leading-relaxed resize-y shadow-inner"
                 />
              </div>
            ))}
          </div>
        </section>
      </div>

      <footer className="bg-slate-50 p-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-slate-500 text-sm">
           Asegúrese de haber respondido todas las preguntas antes de enviar.
        </div>
        <button
          onClick={() => onSubmit(answers)}
          disabled={isSubmitting}
          className={`px-8 py-3 rounded-lg font-bold text-white shadow-lg transform transition-all 
            ${isSubmitting ? 'bg-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 hover:-translate-y-1'}`}
        >
          {isSubmitting ? 'Analizando Respuestas...' : 'Entregar Examen'}
        </button>
      </footer>
    </div>
  );
};

export default ExamView;
