import { Check, ChevronDown, ChevronUp, Download } from 'lucide-react';
import { useState } from 'react';
import { useData } from '../context/Data.context';
import { useToast } from '../context/Toast.context';
import TesView from './TesView';

const CurriculumView = ({ onNavigate }) => {
    const { modules, pdfs, student, setTest } = useData();
    const [expandedModule, setExpandedModule] = useState(null);
    const [busyId, setBusyId] = useState(null);
    const completedModules = student?.completedModuleIds || [];
    const completedCount = completedModules.length;
    const { showToast } = useToast();
    const handleComplete = async (mod) => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/test/students/complete-module/?moduleId=${mod._id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
            });
            const data = await response.json();
            if (!response.ok) {
                showToast(data.type, data?.message);
                return;
            }
            if (response.ok) {
                console.log('Test data:', data);
                setTest(data?.test);
                onNavigate('tests');
            }
        }
        catch (error) {
            showToast('error', 'Error marking module as complete. Please try again.');
        }
    }

    return (
        <section className="min-w-screen lg:max-w-5xl lg:min-w-5xl mx-auto px-5 sm:px-8 py-3 space-y-8">
            <header className='flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-line
            pb-8'>
                <div className="space-y-2 max-w-2xl">
                    <p className="text-sm text-ink-muted">Curriculum · First Year Department</p>
                    <h1 className="font-display text-2xl font-medium text-ink">
                        Club Syllabus &amp; Learning Path
                    </h1>
                    <p className="text-sm text-ink-muted leading-relaxed">
                        Grammar and communication sequence progressing from foundational articles
                        to confident active and passive voice mastery.
                    </p>
                </div>

                <div className="min-w-50 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-ink-muted">Progress</span>
                        <span className="font-mono-nums font-semibold text-ink">
                            {completedCount}/{modules?.length} units
                        </span>
                    </div>
                    <div className="h-2 bg-line rounded-full overflow-hidden">
                        <div
                            className="h-full bg-oxford rounded-full transition-all duration-300"
                            style={{ width: `${completedCount / modules?.length}%` }}
                        />
                    </div>
                </div>
            </header>
            <div className="space-y-3">
                {modules?.length === 0 ? (
                    <p className="text-sm text-ink-muted">No modules available.</p>
                ) : (
                    modules?.map((mod) => {
                        const isOpen = expandedModule === mod?._id;
                        const isDone = student?.completedModuleIds?.includes(mod?._id);
                        const linkedPdf = pdfs?.filter((pdf) => pdf.fileName?.includes(mod._id));
                        return (
                            <article key={mod?._id} className="border border-line bg-white rounded-lg overflow-hidden">
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    onClick={() => setExpandedModule(isOpen ? null : mod?._id)}
                                    className="w-full flex items-start justify-between px-5 py-4 hover:bg-paper/60 transition-colors cursor-pointer
                                    text-left">
                                    <div className='space-y-1.5 min-w-0'>
                                        <p className="text-xs text-ink-muted">
                                            Week {String(mod?.week).padStart(2, '0')} · {mod?.category} · {mod?.difficulty} ·{' '}
                                            <span className="font-mono-nums">{mod?.credits} credits</span>
                                            {isDone && (
                                                <>
                                                    {' '}· <span className="text-forest font-medium">Completed</span>
                                                </>
                                            )}
                                        </p>
                                        <h2 className="font-display text-lg sm:text-xl font-medium text-ink">
                                            {mod?.title}
                                        </h2>
                                    </div>
                                    <span className="mt-1 shrink-0 text-ink-muted">
                                        {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                                    </span>
                                </button>
                                {isOpen && (
                                    <div className='px-6 pb-6 pt-2 border-t border-line space-y-s'>
                                        <p className='text-sm text-ink-muted leading-relaxed'>
                                            {mod?.summary}
                                        </p>
                                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                                            <div>
                                                <h3 className='text-sm
                                                mt-3 font-semibold text-ink mb-2'
                                                >Key Topics Covered</h3>
                                                <ul className='space-y-1.5 text-sm pl-5 list-disc text-ink-muted'>
                                                    {mod.topics.map((topic, idx) => (
                                                        <li key={idx}>{topic}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <div>
                                                <h3 className='text-sm mt-3 font-semibold text-ink mb-2'>Learning Outcomes</h3>
                                                <ul className='space-y-1.5 text-sm pl-5 list-disc text-ink-muted mt-3'>
                                                    {mod?.outcomes?.map((outcome, idx) => (
                                                        <li key={idx}>{outcome}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                        <div className='pt-4 border-t border-line flex flex-wrap items-center justify-between gap-4'>
                                            <div className='flex flex-wrap gap-3'>
                                                {linkedPdf?.map((p) => (
                                                    <a key={p?._id}
                                                        href={p?.url}
                                                        className='inline-flex px-3.5 gap-1.5 items-center py-2 text-xs font-medium text-oxford bg-surface-muted hover:bg-line rounded-md transition-colors'
                                                    >
                                                        <Download className='w-3.5 h-3.5'
                                                            aria-hidden='true' />
                                                        {p.title}
                                                    </a>
                                                ))}
                                            </div>
                                            <button
                                                type="button"
                                                disabled={isDone || false}
                                                onClick={() => handleComplete(mod)}
                                                className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${isDone
                                                    ? 'bg-forest/10 text-forest cursor-default'
                                                    : 'bg-oxford hover:bg-oxford-hover text-white'
                                                    }`}
                                            >
                                                <Check className="w-4 h-4" aria-hidden="true" />
                                                {isDone
                                                    ? 'Completed'
                                                    : `Mark Complete (+${mod.credits} pts)`}
                                            </button>
                                        </div>
                                    </div>

                                )}
                            </article>
                        )
                    })
                )}
            </div>
        </section >
    )
}

export default CurriculumView