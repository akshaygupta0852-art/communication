
import { useEffect, useState } from "react";
import {
  Clock3,
  ChevronLeft,
  ChevronRight,
  Flag,
  CheckCircle2,
  Circle,
  Send,
  X
} from "lucide-react";
import { useData } from "../context/Data.context";

const StudentTest = ({onNavigate}) => {
  const { test } = useData();
  const [current, setCurrent] = useState(0);
  const questions = test?.questions || [];
  const correctAnswers = test?.questions?.map(q => {
    
    return { question: q.questionText, correctAnswer: q.correctAnswer };
  }) || [];
  const currQuestion = questions[current];

  useEffect((
  ) => {
        console.log(correctAnswers)
  }, []);
  
  if (!currQuestion) {
    return <div className="flex fixed top-0 w-screen flex-col items-center justify-center min-h-screen bg-paper text-ink">No questions available</div>;
  }

return (
    <section className="flex fixed z-90 top-0 w-screen flex-col min-h-screen bg-paper text-ink">
      <header className="flex items-center gap-3 p-4 border-b border-line">
        <button type="button" onClick={() => onNavigate('curriculum')} className="flex cursor-pointer hover:bg-line rounded-lg items-center gap-2 text-ink-muted hover:text-ink transition-colors">
          <ChevronLeft size={32} />
        </button>
        <h1 className="font-display text-xl font-semibold">{test?.name || "Test"}</h1>
      </header>
      <article className="flex-1 p-4 space-y-6">
        <div className="space-y-2">
          <div className="flex flex-col bg-white border border-line rounded-lg p-4 gap-2">
            <span className="text-ink-muted">Question {current + 1} of {questions.length}</span>
            <span className="text-xl font-semibold text-ink">{currQuestion?.questionText}</span>
          </div>
          <div className="space-y-3">
            {currQuestion?.options?.map((opt, idx) => (
              <button key={idx} className="w-full text-left bg-white border border-line rounded-lg p-3 hover:bg-paper/60 transition-colors"
              onClick={() => {
              }}>
                {opt}
              </button>
            ))}
          </div>
        </div>
      </article>
        <footer className="flex flex-wrap gap-3 p-3 border border-line rounded-2xl bg-white">
          {questions.map((q, idx) => (
            <button key={idx} className={`w-10 h-10 rounded-full flex items-center justify-center ${current === idx ? 'bg-oxford text-white' : 'bg-paper text-ink-muted'} hover:bg-oxford hover:text-white transition-colors`}
              onClick={() => setCurrent(idx)}>
              {idx + 1}
            </button>
          ))}
          <button type="button" className="ml-auto bg-oxford flex items-center justify-center cursor-pointer text-white px-4 py-2 rounded-lg hover:bg-oxford/80 transition-colors"
            onClick={() => {
              if (current < questions.length - 1) {
                setCurrent(prev => prev + 1);
              }
            }}>
            <CheckCircle2 size={20} className="mr-2" />
            Submit
          </button>
        </footer>
      </section>
  );
};

export default StudentTest;

