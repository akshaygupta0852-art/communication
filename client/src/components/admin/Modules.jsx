import { useState } from 'react';
import { useData } from '../../context/Data.context';
import { Upload } from 'lucide-react';

const Modules = () => {
    const { modules } = useData();
    const [selectedModule, setSelectedModule] = useState(modules && modules.length > 0 ? modules[0] : null);
    const [pdfTitle, setPdfTitle] = useState('');
    const [pdfCat, setPdfCat] = useState('');
    const [pdfDiff, setPdfDiff] = useState('All Levels');
    const [pdfDesc, setPdfDesc] = useState('');
    const [pdfFile, setPdfFile] = useState(null);
    return (
        <div className='flex flex-col gap-4'>
            <h2 className='text-xl font-semibold'>PDF Management</h2>
            <p className='text-ink-muted'>Manage your PDF resources here. You can upload, view, and delete PDFs as needed.</p>
            <div className='flex flex-col lg:flex-row gap-6 space-y-4'>
                {/* existing syllabus units */}

                <div className="lg:col-span-7 py-4 max-h-155 px-2 overflow-y-auto bg-white rounded-md border border-line space-y-3">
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

                {/* upload pdf */}
                <div className="flex-2 py-4 px-6 bg-white rounded-md border max-h-155 overflow-y-auto border-line space-y-3">
                    <h2 className="font-display text-md lg:text-xl font-medium text-ink">Upload PDF for Selected Unit</h2>
                    {selectedModule ? (
                        <div>
                            <p className="text-sm text-ink-muted">Uploading PDF for: <span className="font-medium">{selectedModule?.title}</span></p>
                        </div>
                    ) : (
                        <div className="p-4">
                            <p className="text-sm text-ink-muted">Please select a module to upload a PDF.</p>
                        </div>
                    )}
                    <form onSubmit={()=>{console.log('Form submitted');}} className="lg:col-span-5 rounded-lg space-y-4">
            <div>
              <label htmlFor="pdf-title" className="block text-xs font-medium text-ink mb-1">PDF Title</label>
              <input id="pdf-title" required value={pdfTitle} onChange={(e) => setPdfTitle(e.target.value)} className="w-full px-3 py-2 text-sm border border-line rounded-md bg-paper" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="pdf-cat" className="block text-xs font-medium text-ink mb-1">Category</label>
                <input id="pdf-cat" required value={pdfCat} onChange={(e) => setPdfCat(e.target.value)} className="w-full px-3 py-2 text-sm border border-line rounded-md bg-paper" />
              </div>
              <div>
                <label htmlFor="pdf-diff" className="block text-xs font-medium text-ink mb-1">Level</label>
                <select id="pdf-diff" value={pdfDiff} onChange={(e) => setPdfDiff(e.target.value)} className="w-full px-3 py-2 text-sm border border-line rounded-md bg-paper">
                  <option value="All Levels">All Levels</option>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="pdf-desc" className="block text-xs font-medium text-ink mb-1">Description</label>
              <textarea id="pdf-desc" rows={2} value={pdfDesc} onChange={(e) => setPdfDesc(e.target.value)} className="w-full px-3 py-2 text-sm border border-line rounded-md bg-paper" />
            </div>
            <div>
              <label htmlFor="pdf-file" className="block text-xs font-medium text-ink mb-1">PDF File (max 10 MB)</label>
              <input
                id="pdf-file"
                type="file"
                accept="application/pdf,.pdf"
                required
                onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                className="w-full text-xs text-ink-muted"
              />
            </div>
            <button type="submit" className="w-full py-2.5 text-sm font-medium text-white bg-oxford hover:bg-oxford-hover rounded-md cursor-pointer inline-flex items-center justify-center gap-2">
              <Upload className="w-4 h-4" aria-hidden="true" />
              Upload PDF
            </button>
          </form>
                </div>
            </div>
        </div>
    )
}

export default Modules