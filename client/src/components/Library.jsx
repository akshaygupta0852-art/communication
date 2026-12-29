import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import {useData} from '../context/Data.context.jsx';


const Library = () => {
    const { libraryResources } = useData(); // Accessing library resources from context
  return (
    <div>
      <h1 className='text-xl text-center mt-5 font-semibold font-display mb-1'>Library</h1>
      <p className='text-ink-muted text-center text-sm'>Explore the library resources available for students. Click on the resource to view or download it.</p>
      {libraryResources && libraryResources?.length > 0 ?
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-5 lg:px-35 flex-wrap gap-3 '>
      {libraryResources?.map((r)=>{
        return <div className='flex flex-col bg-white cursor-default px-3 py-2 rounded-lg hover:bg-ink-muted/3 transition-colors border border-line w-60 gap-2'>
<h3 className='text-oxford text-sm'>{r.title}</h3>
<p className='text-xs line-clamp-2 text-ink-muted'>{r.description}</p>
<div className='flex mt-3 w-full items-center justify-between'>
  <span className='text-xs text-ink-muted'>Pages : {r.pages}</span>
            <a href={r.url} target='_blank' rel="noopener noreferrer" className='h-7 w-7 flex items-center justify-center cursor-pointer rounded-full bg-oxford hover:bg-oxford-hover transition-colors'>
            <ArrowRightIcon color='white' size={16}/>
          </a>
  </div>
        </div>
      })}

    </div>  : <h1>No Resources available right now...</h1>
    }
    </div>
  )
}

export default Library
