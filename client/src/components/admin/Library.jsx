import { useState } from 'react';
import { useToast } from '../../context/Toast.context';
import { useData } from '../../context/Data.context';

const Library = () => {
    const [title, setTitle] = useState('');
    const [pages, setPages] = useState(0);
    const [description, setDescription] = useState('');
    const [file, setFile] = useState(null);
    const { showToast } = useToast();
    const { libraryResources, setRefreshKey } = useData();

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            const formdata = new FormData();
            formdata.append('title', title);
            formdata.append('pages', pages);
            formdata.append('description', description);
            formdata.append('file', file);
            const response = await fetch(`${import.meta.env.VITE_API_URL}/library/upload`, {
                method: 'POST',
                body: formdata,
                credentials: 'include'
            });
            const data = await response.json();
            if (data.type === 'success') {
                setRefreshKey(prev => prev + 1);
                showToast('success', data.message || 'Resource uploaded successfully.');
                setTitle('');
                setPages(0);
                setDescription('');
                setFile(null);
            }
            if (data.type === 'error') {
                showToast('error', data.message || 'Failed to upload resource.');
            }
        } catch (err) {
            console.error('Error uploading resource:', err);
        }
    }

const deleteResource = async (resourceId) => {
    try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/library/delete/${resourceId}`, {credentials: 'include', method: 'DELETE'});
        const data = await response.json();
        if (data.type === 'success') {
            setRefreshKey(prev => prev + 1);
            showToast('success', data.message || 'Resource deleted successfully.');
        }
    }catch (err) {
        console.error('Error deleting resource:', err);
    }
};

    return (
        <div className='flex flex-col'>
            <h1 className='text-2xl font-semibold font-display mb-3'>Library Management</h1>
            <p>Manage library resources here. You can upload new resources and delete them as needed.</p>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-5'>
                <form onSubmit={(e) => { submitHandler(e) }} className='flex flex-col gap-3 bg-white p-5 rounded-lg shadow-md'>
                    <div className='flex flex-col gap-1 w-full'>
                        <label htmlFor="title" className='block mb-1 text-sm font-medium text-ink'>Title</label>
                        <input type="text" id="title" placeholder='Title'
                            value={title} onChange={(e) => setTitle(e.target.value)}
                            className='border border-line w-full rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent' />
                    </div>
                    <div className='flex flex-col gap-1 w-full'>
                        <label htmlFor="pages" className='block mb-1 text-sm font-medium text-ink'>Pages</label>
                        <input type="number" id="pages"
                            value={pages} onChange={(e) => setPages(e.target.value)}
                            placeholder='Pages' className='border border-line w-full rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent' />
                    </div>
                    <div className='flex flex-col gap-1 w-full'>
                        <label htmlFor="description" className='block mb-1 text-sm font-medium text-ink'>Description</label>
                        <textarea id="description"
                            value={description} onChange={(e) => setDescription(e.target.value)}
                            placeholder='Description' className='border border-line w-full rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent'></textarea>
                    </div>
                    <label htmlFor="file" className='block mb-1 text-sm font-medium text-ink'>Upload File</label>
                    <input
                        onChange={(e) => setFile(e.target.files[0])}
                        type="file" id="file" className='border cursor-pointer border-line w-full rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent' />
                    <p className='text-xs text-muted'>Supported formats: PDF</p>
                    <button type="submit" className='bg-oxford hover:bg-oxford-hover cursor-pointer text-white px-4 py-2 rounded-lg transition-colors duration-300'>Upload Resource</button>
                </form>
                <div className='bg-white p-5 rounded-lg shadow-md flex max-h-120 overflow-scroll flex-col gap-3'>
                    {libraryResources?.length > 0 ? libraryResources.map((resource) => (
                        <div key={resource._id} className='border hover:border-ink/40 hover:bg-ink-muted/3 cursor-default transition-colors duration-300 border-line rounded-lg p-3 flex flex-col gap-2'>
                            <div className='flex justify-between items-center'>
                                <span className='font-medium text-ink'>{resource.title}</span>
                                <span className='text-xs text-ink-muted'>Pages: {resource.pages}</span>
                            </div>

                            <p className='text-xs text-ink-muted'>{resource.description}</p>
                        <div className='flex justify-between items-center'>
                                                        <button type='button' onClick={()=>{
                                                            deleteResource(resource._id)
                                                        }} className='text-xs text-crimson cursor-pointer hover:underline'>Delete</button>
                            <a href={resource.url} target="_blank" rel="noopener noreferrer" className='text-xs text-right text-oxford hover:underline'>View Resource</a>
                        </div>

                        </div>
                    )) : (
                        <p className='text-sm text-muted'>No resources available.</p>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Library
