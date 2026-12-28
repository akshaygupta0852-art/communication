import React from 'react'
import { useState } from 'react';
import {lazy, Suspense} from 'react';
import Test from '../components/admin/Test';
const Syllabus = lazy(() => import('../components/admin/Syllabus'));
const Modules = lazy(() => import('../components/admin/Modules'));
const Library = lazy(() => import('../components/admin/Library'));
const Admin = () => {
    const Valid_Tabs = [
        'Student',
        'Syllabus',
        'PDF',
        'Test',
        "Library"
    ];
    const [activeTab, setActiveTab] = useState('Library');
    return (
        <section className="max-w-5xl mx-auto px-5 sm:px-8 py-6 space-y-12">
            <header className='flex flex-col justify-between gap-3 border-b border-line
      pb-4'>
            <span className="text-sm text-ink-muted">Coordinator Panel · Akshay Dadarya</span>
                <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                <p className="text-base text-ink-muted leading-relaxed">
                    Welcome to the admin dashboard. Here you can manage users, view analytics, and perform administrative tasks.
                </p>
            </header>
            <div className='flex bg-line px-2 py-1 justify-between rounded-lg overflow-hidden'>
                {Valid_Tabs.map((tab) => (
                    <button
                        key={tab}
                        className={`flex-1 py-1 text-sm px-4 text-center font-medium transition-colors 
                            cursor-pointer duration-300 ${activeTab === tab ? 'bg-paper' : 'bg-line text-ink-muted hover:text-ink'}`}
                        onClick={()=>setActiveTab(tab)}>{tab}</button>
                ))}
            </div>
            <Suspense fallback={<div>Loading...</div>}>
                {activeTab === 'Syllabus' && <Syllabus />}
                {activeTab === 'Student' && <div>Student Management Coming Soon...</div>}
                {activeTab === 'PDF' && <Modules />}
                {activeTab === 'Test' && <Test />}
                {activeTab === 'Library' && <Library />}
            </Suspense>
        </section>
    )

}

export default Admin