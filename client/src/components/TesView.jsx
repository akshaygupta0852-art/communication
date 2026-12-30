
import { useState } from "react";
import {
  ChevronLeft,
  CheckCircle2,
} from "lucide-react";
import { useData } from "../context/Data.context";
import { useToast } from "../context/Toast.context";

const StudentTest = ({ onNavigate }) => {
  const { test, student, setRefreshKey, loading, setLoading } = useData();
  const { showToast, showDialogue } = useToast();
  const [current, setCurrent] = useState(0);
  const questions = test?.questions || [];
  const [selectedAnswers, setSelectedAnswers] = useState(Array(questions.length).fill(null));
  const correctAnswers = test?.questions?.map(q => {
    return { question: q.questionText, correctAnswer: q.correctAnswer };
  }) || [];
  const currQuestion = questions[current];

  if (!currQuestion) {
    return <div className="flex fixed top-0 bottom-0 left-0 right-0 w-screen flex-col items-center justify-center min-h-dynamic bg-paper text-ink">No questions available</div>;
  }

const answerChecker = (answer) => {
  setSelectedAnswers(prev => ({
    ...prev,
    [current]: answer
  }));
};

  const calculateResult = () => {
    let correct = 0;
    let incorrect = 0;
    let marks = 0;

    questions.forEach((question, index) => {
      const selectedAnswer = selectedAnswers[index];

      // Skip unanswered questions
      if (selectedAnswer === undefined || selectedAnswer === null) return;

      if (selectedAnswer === question.correctAnswer) {
        correct++;
        marks += question.credits || 0;
      } else {
        incorrect++;
        marks -= 1;
      }
    });

    return {
      correct,
      incorrect,
      unanswered: questions.length - correct - incorrect,
      marks
    };
  };

  const onSubmitTest = async () => {
    setLoading(true);
    const result = calculateResult();

    const payload = {
      testId: test?._id,
      correctAnswers: result.correct,
      incorrectAnswers: result.incorrect,
      unanswered: result.unanswered,
      marks: result.marks,
      TestOf: test?.TestOf,
      userId: student?._id
    };


    if (result.marks < test?.passingCredits) {
      showToast(
        "info",
        `You scored ${result.marks} marks. You need ${test?.passingCredits} marks to pass.`
      );
    } else {
      showToast(
        "success",
        `You scored ${result.marks} marks. Congratulations!`
      );
      const response = await fetch(`${import.meta.env.VITE_API_URL}/test/students/submit-test`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload),
        credentials: "include"
      });
      if (!response.ok) {
        const errorData = await response.json();
        showToast("error", errorData.message || "Failed to submit test.");
        return;
      }
      const data = await response.json();
      setLoading(false);
      setRefreshKey(prev => prev + 1);
    }
  };

  return (
    <section className="flex fixed z-90 top-0 w-screen flex-col min-h-screen bg-paper text-ink">
      <header className="flex items-center gap-3 p-4 border-b border-line">
        <button type="button" onClick={() => onNavigate('curriculum')} className="flex cursor-pointer hover:bg-line rounded-lg items-center gap-2 text-ink-muted hover:text-ink transition-colors">
          <ChevronLeft size={26} />
        </button>
        <h1 className="font-display text-lg font-semibold">{test?.name || "Test"}</h1>
      </header>
      <article className="flex-1 p-4 space-y-6">
        <div className="space-y-2">
          <div className="flex flex-col bg-white border border-line rounded-lg p-4 gap-2">
            <span className="text-ink-muted text-xs">Question {current + 1} of {questions.length}</span>
            <span className="text-lg font-semibold text-ink">{currQuestion?.questionText}</span>
          </div>
          <div className="space-y-3">
            {currQuestion?.options?.map((opt, idx) => (
              <button key={idx} className={`w-full text-sm text-left border cursor-pointer hover:bg-bronze/30 ${selectedAnswers[current] === opt ? 'border-oxford bg-bronze/30' : 'border-line'} rounded-lg p-3 transition-colors`}
                onClick={() => {
                  answerChecker(opt);
                  if (current < questions.length - 1) {
                    setCurrent(prev => prev + 1);
                  }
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
        <button disabled={loading} type="button" className="ml-auto bg-oxford flex items-center justify-center cursor-pointer text-white px-4 py-2 rounded-lg hover:bg-oxford/80 transition-colors"
          onClick={() => {
            onSubmitTest();
            onNavigate('curriculum');
          }}>
          <CheckCircle2 size={20} className="mr-2" />
          Submit
        </button>
      </footer>
    </section>
  );
};

export default StudentTest;

