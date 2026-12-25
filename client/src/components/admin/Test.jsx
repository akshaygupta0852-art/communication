import { useState, useRef } from 'react';
import { useData } from '../../context/Data.context';
import { Upload } from 'lucide-react';
import { useToast } from '../../context/Toast.context';

const Test = () => {
    const { modules, setRefreshKey } = useData();
    const [selectedModule, setSelectedModule] = useState(modules && modules.length > 0 ? modules[0] : null);
    const [testName, setTestName] = useState('');
    const [passingCredits, setPassingCredits] = useState('');
    const [numberOfQuestions, setNumberOfQuestions] = useState(0);
    const { showToast } = useToast();
    const questionContainer = useRef(null);
    const [expandedQuestions, setExpandedQuestions] = useState('question-1');
    const [questions, setQuestions] = useState([]);

    const handleQuestionCount = (value) => {
        const count = Math.max(0, Number(value) || 0);

        setNumberOfQuestions(count);

        setQuestions((prev) => {
            if (count > prev.length) {
                return [
                    ...prev,
                    ...Array.from(
                        { length: count - prev.length },
                        () => ({
                            questionText: "",
                            options: ["", "", "", ""],
                            correctAnswer: "",
                            credits: ''
                        })
                    )
                ];
            }

            return prev.slice(0, count);
        });
    };

    const updateQuestion = (index, field, value) => {
        setQuestions((prev) =>
            prev.map((question, i) =>
                i === index
                    ? { ...question, [field]: value }
                    : question
            )
        );
    };

    const questionsFields = (question, index) => (
        <div className="flex flex-col gap-2">

            <label className="text-xs font-medium text-ink">
                Question
            </label>

            <textarea
                value={question.questionText}
                placeholder="Enter your question"
                rows={2}
                required
                onChange={(e) =>
                    updateQuestion(index, "questionText", e.target.value)
                }
                className="w-full px-3 py-2 text-sm border border-line rounded-md bg-paper"
            />

            <label className="text-xs font-medium text-ink">
                Options (one per line)
            </label>

            <textarea
                value={question.options.join("\n")}
                placeholder={"Option-1\nOption-2\nOption-3\nOption-4"}
                rows={4}
                required
                onChange={(e) =>
                    updateQuestion(
                        index,
                        "options",
                        e.target.value.split("\n")
                    )
                }
                className="border-line border bg-paper rounded-md text-sm px-3 w-full"
            />

            <label className="text-xs font-medium text-ink">
                Correct Answer
            </label>

            <select
                value={question.correctAnswer}
                required
                onChange={(e) =>
                    updateQuestion(index, "correctAnswer", e.target.value)
                }
                className="w-full px-3 py-2 text-sm border border-line rounded-md bg-paper"
            >
                <option value="">Select correct answer</option>

                {question.options.map((option, i) => (
                    <option key={i} value={option} disabled={!option.trim()}>
                        {option.trim() || `Option ${i + 1}`}
                    </option>
                ))}
            </select>

            <label className="text-xs font-medium text-ink">
                Credits
            </label>

            <input
                type="number"
                min={1}
                required
                value={question.credits}
                onChange={(e) =>
                    updateQuestion(index, "credits", Number(e.target.value))
                }
                className="w-full px-3 py-2 text-sm border border-line rounded-md bg-paper"
            />

        </div>
    );

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(!selectedModule){
            showToast('error', "Please select module first!")
            return;
        }

        const totalCredits = questions.reduce(
            (total, q) => total + Number(q.credits),
            0
        );

        if (Number(passingCredits) > totalCredits) {
            showToast("error", "Passing credits cannot exceed total credits of all questions.");
            return;
        }

        const payload = {
            name: testName,
            TestOf: selectedModule._id,
            passingCredits: Number(passingCredits),
            questions
        };
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/test/admin/add`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
                credentials: 'include'
            });
            const result = await response.json();
            if (!response.ok) {
                showToast('error', result.message || 'Failed to create test');
                throw new Error(result.message || 'Failed to create test');
            }
            showToast('success', 'Test created successfully!');
            e.target.reset();
            setTestName('');
            setPassingCredits('');
            setNumberOfQuestions(0);
            setQuestions([]);
            setRefreshKey(prev => prev + 1);
        } catch (error) {
            showToast('error', error.message);
        }
    };

    return (
        <section className="max-w-5xl px-5 sm:px-8 py-2 space-y-4">
            <header className='flex flex-col justify-between gap-3 border-b border-line
      pb-4'>
                <h1 className="text-3xl font-bold">Test Management</h1>
                <p className="text-base text-ink-muted leading-relaxed">
                    Manage your tests and questions here.
                </p>
            </header>
            <article className="grid grid-cols-1 md:grid-cols-2 gap-4 overflow-hidden">
                {/* existing syllabus units */}
                <div className="py-4 lg:min-h-155 max-h-155 px-2 overflow-y-auto bg-white rounded-md border border-line space-y-3">
                    <h2 className="font-display text-md lg:text-xl font-medium text-ink px-4">Existing Syllabus Units</h2>
                    {modules ? modules?.map((m) => (
                        <div key={m?._id} onClick={() => setSelectedModule(m)} className={`border cursor-pointer overflow-y-scoll ${selectedModule?._id === m?._id ? 'border-oxford bg-green-300/20' : 'border-line bg-paper'} rounded-lg p-5 flex items-start justify-between gap-4`}>
                            <div>
                                <p className="text-xs text-ink-muted">Week {m?.week} · {m?.category} · {m?.difficulty} · {m?.credits} pts</p>
                                <p className="font-medium text-ink mt-1">{m?.title}</p>
                            </div>
                        </div>
                    )) : <div className="text-sm text-crimson px-4">No syllabus units found.</div>}
                </div>
                {/* test creation for selected module */}
                <div className="py-4 px-6 bg-white rounded-md border max-h-155 overflow-y-auto border-line space-y-3">
                    <h2 className="font-display text-md lg:text-xl font-medium text-ink">Create Test for Selected Unit</h2>
                    {selectedModule ? (
                        <div>
                            <p className="text-sm text-ink-muted">{selectedModule?.title}</p>
                        </div>
                    ) : (
                        <p className="text-sm text-ink-muted">No module selected.</p>
                    )}
                    <form onSubmit={(e) => handleSubmit(e)} className="lg:col-span-5 rounded-lg space-y-4">
                        <div>
                            <label htmlFor="test-name" className="block text-xs font-medium text-ink mb-1">Test Name</label>
                            <input id="test-name" required value={testName} placeholder='e.g Basic sentences test' onChange={(e) => setTestName(e.target.value)} className="w-full px-3 py-2 text-sm border border-line rounded-md bg-paper" />
                        </div>
                        <div>
                            <label htmlFor="passing-credits" className="block text-xs font-medium text-ink mb-1">Passing Credits</label>
                            <input id="passing-credits" placeholder='e.g. 30' type="number" min={0} required value={passingCredits} onChange={(e) => setPassingCredits(e.target.value)} className="w-full px-3 py-2 text-sm border border-line rounded-md bg-paper" />
                        </div>
                        <div>
                            <label htmlFor="Number-of-questions" className="block text-xs font-medium text-ink mb-1">Number of Questions</label>
                            <input
                                id="Number-of-questions"
                                type="number"
                                min={1}
                                required
                                value={numberOfQuestions}
                                onChange={(e) => handleQuestionCount(e.target.value)}
                                className="w-full px-3 py-2 text-sm border border-line rounded-md bg-paper"
                            />
                        </div>
                        <div ref={questionContainer} className="space-y-4 flex flex-col">

                            {questions.map((question, index) => (
                                <article
                                    key={index}
                                    className="border border-line bg-paper rounded-md p-3 space-y-2"
                                >
                                    <div
                                        id={`question-${index}`}
                                        aria-expanded={expandedQuestions.includes(`question-${index}`)}
                                        onClick={() => {
                                            setExpandedQuestions((prev) =>
                                                prev.includes(`question-${index}`)
                                                    ? prev.filter(q => q !== `question-${index}`)
                                                    : [...prev, `question-${index}`]
                                            );
                                        }}
                                        className="cursor-pointer rounded-md"
                                    >
                                        <h3 className="text-sm font-medium text-ink">
                                            Question {index + 1}
                                        </h3>
                                    </div>

                                    {expandedQuestions.includes(`question-${index}`) &&
                                        questionsFields(question, index)
                                    }
                                </article>
                            ))}

                        </div>
                        <button type="submit" className="w-full py-2.5 text-sm font-medium text-white bg-oxford hover:bg-oxford-hover rounded-md cursor-pointer inline-flex items-center justify-center gap-2">
                            <Upload className="w-4 h-4" aria-hidden="true" />
                            Create Test
                        </button>
                    </form>
                </div>
            </article>
        </section>
    )
}

export default Test;