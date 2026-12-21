import { Check, ChevronDown, ChevronUp, Download } from 'lucide-react';
import { useState } from 'react';

const CurriculumView = () => {
    return (
        <section className="max-w-5xl mx-auto px-5 sm:px-8 py-6 space-y-12">
            <header className='flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-line
            pb-8'>
                <div className="space-y-2 max-w-2xl">
                    <p className="text-sm text-ink-muted">Curriculum · First Year Department</p>
                    <h1 className="font-display text-3xl font-medium text-ink">
                        Club Syllabus &amp; Learning Path
                    </h1>
                    <p className="text-base text-ink-muted leading-relaxed">
                        A six-week grammar and communication sequence progressing from foundational articles
                        to confident active and passive voice mastery.
                    </p>
                </div>
            </header>
        </section>
    )
}

export default CurriculumView