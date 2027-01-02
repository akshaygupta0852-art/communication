import { ArrowLeft } from "lucide-react";
import { useData } from "../context/Data.context.jsx";
import { useState } from "react";
import { useToast } from "../context/Toast.context.jsx";
import ws  from "../hook/ws.js";

const Chat = ({ onNavigate }) => {
    const { student } = useData();
    const { showToast } = useToast();
    const [messages, setMessages] = useState('');

    const handleSendMessage = () => {
        if (messages.trim() === '') {
            showToast('error', 'Message cannot be empty.');
            setMessages('');
            return;
        };
        if(ws && ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ rollNo: student.rollNo, username: student.username, message: messages, time: Date.now() }));
            setMessages('');
        }
    };

    return (
        <section className='fixed z-50 top-0 left-0 right-0 bg-surface-muted bottom-0 flex flex-col items-center justify-center h-full w-full'>
            <div className='w-full h-full lg:w-1/3 bg-paper border flex flex-col border-line rounded-lg'>
                <div className='flex h-12 items-center gap-4 px-4 bg-oxford text-white border-b border-line'>
                    <ArrowLeft onClick={() => onNavigate('home')} className=' cursor-pointer hover:bg-gray-400/58 transition-colors rounded-full' />
                    <h1 className='text-sm lg:text-lg font-bold'>Discussion</h1>
                </div>
                <div className='flex-1 bg-paper flex flex-col gap-2 p-4 overflow-y-auto'>
                    <p className='text-sm text-muted-foreground'>Welcome to the discussion!</p>
                </div>
                <div className='flex gap-2 p-4 border-t border-line'>
                    <input value={messages} onChange={(e) => setMessages(e.target.value)} type="text" placeholder='Type your message...' className='flex-1 bg-surface-muted border border-line rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-oxford focus:border-transparent' />
                    <button onClick={handleSendMessage} className='bg-oxford text-white px-4 py-2 rounded-lg hover:bg-oxford-dark transition-colors'>Send</button>
                </div>
            </div>
        </section>
    )
}

export default Chat
