import React, { useState } from 'react'
import { useData } from '../../context/Data.context.jsx'


const Signup = ({ setAuthMethod, setView }) => {
    const [showPass, setShowPass] = useState('false');
    const [username, setUsername] = useState('');
    const [rollNo, setRollNumber] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [branch, setBranch] = useState('CSE');

    const [msg, setMsg] = useState('');
    const { setIsLoggedIn, setRole, setStudent } = useData();
    const { loading, setLoading } = useData();

    const handleSubmit = async (e) => {
        setLoading(true);
        e.preventDefault();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!username || !rollNo || !email || !password || !branch) {
            setMsg('All fields are required');
            setTimeout(() => setMsg(''), 2000);
            return;
        }
        if (!emailRegex.test(email)) {
            setMsg('Please enter a valid email address');
            setTimeout(() => setMsg(''), 2000);
            return;
        }
        const rollNoRegex = /^0612[A-Z]{2}.{6}$/;
        if (!rollNoRegex.test(rollNo)) {
            setMsg('Please enter a valid roll number');
            setTimeout(() => setMsg(''), 2000);
            return;
        }
        if (password.length < 8) {
            setMsg('Password must be at least 8 characters long');
            setTimeout(() => setMsg(''), 2000);
            return;
        }
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/register`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, rollNo, email, password, branch })
            });
            const data = await response.json();
            if (response.ok) {
                console.log('Registration successful:', data);
                
                localStorage.setItem('isLoggedIn', 'true');
                setIsLoggedIn(true);
                setRole(data?.student?.role);
                setMsg(data?.message);
                setStudent(data?.student);
                setView('home');
            } else {
                setMsg(data?.message);
                setTimeout(() => setMsg(''), 2000);
                console.error('Registration failed:', data);
            }
            setLoading(false);
        } catch (error) { console.error('Error during registration:', error); }
    };

    const branches = [
        {
            name: 'CSE',
            value: 'CSE'
        },
        {
            name: 'AI',
            value: 'AI'
        },
        {
            name: 'EX',
            value: 'EX'
        },
        {
            name: 'Mechanical',
            value: 'Mech'
        },
        {
            name: 'Civil',
            value: 'Civil'
        },
    ]
    return (
        <form onSubmit={handleSubmit} className='flex w-full flex-col gap-2'>
            <div className='flex gap-3 items-center w-full'>
                <label htmlFor="username" className='block text-xs text-ink font-medium'>Username : </label>
                <input type="text" id="username" placeholder='E.g. Akshay Dadarya' className='border border-line outline-none
                    text-sm flex-1 rounded-md p-1 ml-auto max-w-45 lg:max-w-60'
                    onChange={(e) => setUsername(e.target.value)} />
            </div>
            <div className='flex gap-3 items-center w-full'>
                <label htmlFor="rollNumber" className='block text-xs text-ink font-medium'>Roll Number : </label>
                <input type="text" id="rollNumber" placeholder='E.g. 0612CS261XXX' className='border border-line outline-none
                    text-sm flex-1 rounded-md p-1
                    ml-auto max-w-45 lg:max-w-60'
                    minLength="12" maxLength="12"
                    onChange={(e) => setRollNumber(e.target.value)} />
            </div>
            <div className='flex gap-3 items-center w-full'>
                <label htmlFor="email" className='block text-xs text-ink font-medium'>Email : </label>
                <input type="email" id="email" placeholder='E.g. 123@gmail.com' className='border border-line outline-none
                    text-sm flex-1 rounded-md p-1
                    ml-auto max-w-45 lg:max-w-60'
                    onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className='flex gap-3 items-center w-full'>
                <label htmlFor='branch' className='block text-xs text-ink font-medium'>Branch : </label>
                <select name="branch" id="branch" className='border border-line outline-none
                    text-sm flex-1 rounded-md p-1
                    ml-auto max-w-45 lg:max-w-60'
                    onChange={(e) => setBranch(e.target.value)}>
                    {branches.map((branch) => (
                        <option key={branch.value} value={branch.value}>
                            {branch.name}
                        </option>
                    ))}
                </select>
            </div>
            <div className='flex gap-3 items-center w-full'>
                <label htmlFor="password" className='block text-xs text-ink font-medium'>Password : </label>
                <input minLength="8" type={!showPass ? "text" : "password"} id="password" placeholder='Enter your password' className='border border-line outline-none
                    text-sm flex-1 rounded-md p-1
                    ml-auto max-w-45 lg:max-w-60' onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div className='flex gap-3 items-center w-full'>
                <input type="checkbox" id="showPass" className='cursor-pointer' onChange={() => setShowPass(!showPass)} />
                <label htmlFor="showPass" className='cursor-pointer text-xs text-ink font-medium'>Show Password</label>
            </div>
            <div className='flex gap-3 h-3 items-center w-full'>
                <small className='text-xs text-crimson'>{msg}</small>
            </div>
            <button type='submit' disabled={loading} className='bg-oxford text-white font-medium text-sm rounded-md py-1.5 px-3 w-full hover:bg-oxford-dark transition-colors mt-5'>Sign Up</button>
            <small className='text-xs text-ink-muted'>Already have an account? <span className='text-oxford cursor-pointer hover:underline' onClick={() => setAuthMethod('signin')}>Sign In</span></small>
        </form>
    )
}

export default Signup