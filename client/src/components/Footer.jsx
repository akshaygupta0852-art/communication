import React from 'react'

const Footer = ({ onNavigate, onOpenAdmin }) => {
  return (
<footer className="border-t border-line bg-surface-muted/70 mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-4">
          <p className="font-display text-2xl font-semibold text-ink">Communication Club</p>
          <p className="text-sm text-ink-muted max-w-md leading-relaxed">
            A student-led collegiate initiative under the supervision of the First Year Department,
            dedicated to daily English practice, structured grammar mastery, and articulate public speaking.
          </p>
          <p className="font-display italic text-base text-oxford pt-1">
            &ldquo;Success never came in one day, it&rsquo;s a long process.&rdquo;
          </p>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h3 className="text-sm font-semibold text-ink">Explore</h3>
          <ul className="space-y-2 text-sm text-ink-muted">
            <li>
              <button type="button" onClick={() => onNavigate('curriculum')} className="hover:text-oxford cursor-pointer">
                Syllabus & Curriculum
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('library')} className="hover:text-oxford cursor-pointer">
                PDF Study Library
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('practice')} className="hover:text-oxford cursor-pointer">
                English Practice Studio
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('polls')} className="hover:text-oxford cursor-pointer">
                Live Polls & Tasks
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('tests')} className="hover:text-oxford cursor-pointer">
                Timed Assessments
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3">
          <h3 className="text-sm font-semibold text-ink">Leadership & Supervision</h3>
          <dl className="space-y-2 text-sm text-ink-muted">
            <div>
              <dt className="text-ink font-medium">Founder, Initiator & Lead Developer</dt>
              <dd>Akshay Dadarya</dd>
            </div>
            <div>
              <dt className="text-ink font-medium">Co-Founder</dt>
              <dd>Satyam Mishra</dd>
            </div>
            <div>
              <dt className="text-ink font-medium">Academic Supervision</dt>
              <dd>First Year Department</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <p>© {new Date().getFullYear()} Communication Club · Developed by Akshay Dadarya</p>
          <button
            type="button"
            onClick={()=>{onNavigate('admin')}}
            className="text-ink-muted hover:text-oxford underline underline-offset-4 cursor-pointer"
          >
            Admin Console
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer