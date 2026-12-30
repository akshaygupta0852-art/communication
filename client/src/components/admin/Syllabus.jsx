import { useState } from 'react';
import { useData } from '../../context/Data.context';
import { useToast } from '../../context/Toast.context';

const Syllabus = () => {
    const [modWeek, setModWeek] = useState('8');
    const [modTitle, setModTitle] = useState('');
    const [modCat, setModCat] = useState('');
    const [modDiff, setModDiff] = useState('Medium');
    const [modSummary, setModSummary] = useState('');
    const [modTopics, setModTopics] = useState('');
    const [modCredits, setModCredits] = useState('');
    const [message, setMessage] = useState('');
    const { showToast } = useToast();
    const { modules, setRefreshKey } = useData();
    const { loading, setLoading } = useData();

    // create syllabus unit

    const handleCreateModule = async (e) => {
        setLoading(true);
        e.preventDefault();
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/syllabus/add`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include', // Include cookies in the request
                body: JSON.stringify({
                    modWeek,
                    modTitle,
                    modCat,
                    modDiff,
                    modSummary,
                    modTopics,
                    modCredits
                })
            });
            const data = await response.json();
            if (data.type === 'success') {
                setModWeek('');
                setModTitle('');
                setModCat('');
                setModDiff('Medium');
                setModSummary('');
                setModTopics('');
                setModCredits('');
                setMessage('Syllabus unit created successfully!');
                setTimeout(() => setMessage(''), 3000); // Clear message after 3 seconds
                setRefreshKey(prev => prev + 1); // Trigger a refresh to fetch the updated modules
                showToast(data.type, data.message || 'Syllabus unit created successfully!');
                setLoading(false);
            } else {
                showToast(data.type, data.message || 'Failed to create syllabus unit.');
            }
        } catch (error) {
            console.error('Error creating module:', error);
            showToast('error', error || 'An error occurred while creating the syllabus unit.');
        }
        setLoading(false);
    };
    const handleDeleteModule = async (moduleId) => {
        setLoading(true);
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/syllabus/delete/${moduleId}`, {
                method: 'DELETE',
                credentials: 'include', // Include cookies for authentication
            });
            const data = await response.json();
            if (data.type === 'success') {
                setLoading(false);
                setMessage('Syllabus unit deleted successfully!');
                setTimeout(() => setMessage(''), 3000); // Clear message after 3 seconds
                setRefreshKey(prev => prev + 1); // Trigger a refresh to fetch the updated modules
                showToast(data.type, data.message || 'Syllabus unit deleted successfully!');
            } else {
                showToast(data.type, data.message || 'Failed to delete syllabus unit.');
            }
        } catch (error) {
            console.error('Error deleting module:', error);
            showToast('error', error || 'An error occurred while deleting the syllabus unit.');
        }
    };

    return (
        <div className="max-w-5xl px-5 sm:px-8 space-y-4 flex flex-col gap-2">
            <div className="grid max-h-500 grid-cols-1 lg:grid-cols-12 gap-8">
                <form onSubmit={handleCreateModule} className="lg:col-span-5 bg-white border border-line rounded-lg p-6 space-y-4">
                    <h2 className="font-display text-md lg:text-xl font-medium text-ink">Add Syllabus Unit</h2>
                    <div className="grid grid-cols-3 gap-3">
                        <div>
                            <label htmlFor="mod-week" defaultValue="1" placeholder="e.g., 1, 2" className="block text-xs font-medium text-ink mb-1">Week</label>
                            <input id="mod-week" type="number" min="1" max="52" required value={modWeek} onChange={(e) => setModWeek(e.target.value)} className="w-full px-3 py-2 text-sm font-mono-nums border border-line rounded-md bg-paper" />
                        </div>
                        <div>
                            <label htmlFor="mod-diff" className="block text-xs font-medium text-ink mb-1">Level</label>
                            <select id="mod-diff" value={modDiff} onChange={(e) => setModDiff(e.target.value)} className="w-full px-3 py-2 text-sm border border-line rounded-md bg-paper">
                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="mod-pts" className="block text-xs font-medium text-ink mb-1">Credits</label>
                            <input id="mod-pts" type="number" min="5" max="200"
                                placeholder="e.g., 30" required value={modCredits} onChange={(e) => setModCredits(e.target.value)} className="w-full px-3 py-2 text-sm font-mono-nums border border-line rounded-md bg-paper" />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="mod-title" className="block text-xs font-medium text-ink mb-1">Unit Title</label>
                        <input id="mod-title" required value={modTitle} onChange={(e) => setModTitle(e.target.value)} placeholder="e.g., Prepositions & Phrasal Verbs" className="w-full px-3 py-2 text-sm border border-line rounded-md bg-paper" />
                    </div>
                    <div>
                        <label htmlFor="mod-cat" className="block text-xs font-medium text-ink mb-1">Category</label>
                        <input id="mod-cat" placeholder="e.g., Grammar, Vocabulary, Listening" required value={modCat} onChange={(e) => setModCat(e.target.value)} className="w-full px-3 py-2 text-sm border border-line rounded-md bg-paper" />
                    </div>
                    <div>
                        <label htmlFor="mod-sum" className="block text-xs font-medium text-ink mb-1">Summary</label>
                        <textarea id="mod-sum" placeholder="A brief overview of the unit..." rows={2} required value={modSummary} onChange={(e) => setModSummary(e.target.value)} className="w-full px-3 py-2 text-sm border border-line rounded-md bg-paper" />
                    </div>
                    <div>
                        <label htmlFor="mod-topics" className="block text-xs font-medium text-ink mb-1">Topics (one per line)</label>
                        <textarea id="mod-topics" placeholder={`Topic 1\nTopic 2\nTopic 3`} rows={3} required value={modTopics} onChange={(e) => setModTopics(e.target.value)} className="w-full px-3 py-2 text-sm border border-line rounded-md bg-paper" />
                    </div>
                    <div className="text-xs h-7 text-ink-muted">Note: Topics should be separated by new lines.<br />{message && <p className="text-sm text-crimson">{message}</p>}</div>

                    <button disabled={loading} type="submit" className="w-full py-2.5 text-sm font-medium text-white bg-oxford hover:bg-oxford-hover rounded-md cursor-pointer">
                        Save Syllabus Unit
                    </button>
                </form>
                {/* existing syllabus units */}
                <div className="lg:col-span-7 py-4 max-h-155 px-2 overflow-y-auto bg-white rounded-md border border-line space-y-3">
                    <h2 className="font-display text-md lg:text-xl font-medium text-ink px-4">Existing Syllabus Units</h2>
                    {modules ? modules?.map((m) => (
                        <div key={m?._id} className="bg-paper border overflow-y-scoll border-line rounded-lg p-5 flex items-start justify-between gap-4">
                            <div>
                                <p className="text-xs text-ink-muted">Week {m?.week} · {m?.category} · {m?.difficulty} · {m?.credits} pts</p>
                                <p className="font-medium text-ink mt-1">{m?.title}</p>
                            </div>
                            <div className="flex gap-2 flex-col">
                                <button
                                    type="button"
                                    disabled={loading}
                                    onClick={() => handleDeleteModule(m?._id)}
                                    className="px-2.5 py-1 text-xs text-crimson border border-crimson/25 rounded hover:bg-crimson/8 cursor-pointer"
                                >
                                    Delete
                                </button>
                                {/* <button
                                    type="button"
                                    className="px-2.5 py-1 text-xs text-oxford border border-oxford/25 rounded hover:bg-oxford/8 cursor-pointer"
                                >
                                    Edit
                                </button> */}
                            </div>
                        </div>
                    )) : <div className="text-sm text-crimson px-4">No syllabus units found.</div>}
                </div>
            </div>
        </div>
    )
}

export default Syllabus