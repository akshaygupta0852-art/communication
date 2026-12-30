import { useState } from 'react';
import { useData } from '../../context/Data.context';
import { Upload } from 'lucide-react';
import { useToast } from '../../context/Toast.context';



const Modules = () => {
    const { modules, pdfs, loading, setLoading, setRefreshKey } = useData();
    const [selectedModule, setSelectedModule] = useState(modules && modules.length > 0 ? modules[0] : null);
    const [pdfTitle, setPdfTitle] = useState('');
    const [pdfFile, setPdfFile] = useState(null);
    const { showToast } = useToast();
    const selectedModulePdfs = selectedModule && selectedModule?.pdfIds?.length > 0 ? pdfs?.filter(pdf => selectedModule?.pdfIds?.includes(pdf._id)) : [];
    
    // upload pdf to module
    const handleModuleUpload = async (moduleId, pdfTitle, pdfFile) => {
        if (!moduleId || !pdfTitle || !pdfFile) {
            console.error('Missing required fields for PDF upload.');
            return;
        }
        const formData = new FormData();
        formData.append('moduleId', moduleId);
        formData.append('title', pdfTitle);
        formData.append('pdf', pdfFile);
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/syllabus/modules/add/${moduleId}`, {
                method: 'POST',
                body: formData,
                credentials: 'include', // Include cookies for authentication
            });

            if (!response.ok) {
                showToast('error', `Failed to upload PDF. Status: ${response.status}`);
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log('PDF uploaded successfully:', data);
            setPdfTitle('');
            setPdfFile(null);
            setRefreshKey(prev => prev + 1); // Trigger a refresh to fetch the updated modules and PDFs
            setLoading(false);
            showToast(data.type, data.message || 'PDF uploaded successfully!');
        } catch (error) {
            console.error('Error uploading PDF:', error);
            showToast('error', error || 'An error occurred while uploading the PDF.');
        }
    };
    // delete pdf from module
    const handleModuleDelete = async (moduleId, pdfId) => {
        setLoading(true);
        if (!moduleId || !pdfId) {
            console.error('Missing required fields for PDF deletion.');
            return;
        }
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/syllabus/modules/delete/${moduleId}/${pdfId}`, {
                method: 'DELETE',
                credentials: 'include',
            });

            if (!response.ok) {
                showToast('error', `Failed to delete PDF. Status: ${response.status}`);
                throw new Error(`HTTP error! status: ${response.status}`);
                return;
            }
            setLoading(false);
            const data = await response.json();
            console.log('PDF deleted successfully:', data);
            showToast(data.type, data.message || 'PDF deleted successfully!');
            setRefreshKey(prev => prev + 1); // Trigger a refresh to fetch the updated modules and PDFs
        } catch (error) {
            console.error('Error deleting PDF:', error);
            showToast('error', error || 'An error occurred while deleting the PDF.');
        }
    };

    return (
        <div className='flex flex-col gap-4'>
            <h2 className='text-xl font-semibold'>PDF Management</h2>
            <p className='text-ink-muted'>Manage your PDF resources here. You can upload, view, and delete PDFs as needed.</p>
            <div className='grid lg:grid-cols-2 lg:gap-6 space-y-4'>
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

                <div className="space-y-4 lg:max-h-155 h-fit flex flex-col">
                    {/* upload pdf */}
                    <div className="py-4 px-6 bg-white rounded-md border overflow-y-auto border-line space-y-3">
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
                        <form onSubmit={() => { console.log('Form submitted'); }} className="lg:col-span-5 rounded-lg space-y-4">
                            <div>
                                <label htmlFor="pdf-title" className="block text-xs font-medium text-ink mb-1">PDF Title</label>
                                <input id="pdf-title" required value={pdfTitle} onChange={(e) => setPdfTitle(e.target.value)} className="w-full px-3 py-2 text-sm border border-line rounded-md bg-paper" />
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
                            <button disabled={loading} type="submit" onClick={(e) => {
                                e.preventDefault();
                                setLoading(true);
                                handleModuleUpload(selectedModule?._id, pdfTitle, pdfFile)
                            }} className="w-full py-2.5 text-sm font-medium text-white bg-oxford hover:bg-oxford-hover rounded-md cursor-pointer inline-flex items-center justify-center gap-2">
                                <Upload className="w-4 h-4" aria-hidden="true" />
                                Upload PDF
                            </button>
                        </form>
                    </div>
                    {/* view existing PDFs */}
                    <div className="flex-2 py-4 px-6 bg-white rounded-md border max-h-155 overflow-y-auto border-line space-y-3">
                        <h2 className="font-display text-md lg:text-xl font-medium text-ink">Existing PDFs for Selected Unit</h2>
                        {selectedModule && (
                            <div>
                                <p className="text-sm text-ink-muted">Viewing PDFs for: <span className="font-medium">{selectedModule?.title}</span></p>
                                {/* List of existing PDFs */}
                                {selectedModulePdfs && selectedModulePdfs.length > 0 ? (
                                    <ul className="mt-2 space-y-2">
                                        {selectedModulePdfs.map((pdf, index) => (
                                            <li key={pdf._id} className="flex items-center justify-between p-2 border border-line rounded-md">
                                                <span className="text-sm text-ink">{pdf.title}</span>
                                                <div className="flex items-center gap-4">
                                                    <a href={pdf.url} target="_blank" rel="noopener noreferrer" className="text-xs text-oxford hover:underline">View</a>
                                                    <button disabled={loading} type="button" onClick={() => handleModuleDelete(selectedModule._id, pdf._id)} className="text-xs cursor-pointer text-crimson hover:underline">Delete</button>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-sm text-ink-muted">No existing PDFs found.</p>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Modules