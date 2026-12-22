import { useState } from 'react'
import { useData } from '../../context/Data.context.jsx'

const Login = ({ setAuthMethod, setView }) => {
  const [showPass, setShowPass] = useState('false');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const { setIsLoggedIn, setRole, setStudent } = useData();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!email || !password) {
      setMsg('All fields are required');
      setTimeout(() => setMsg(''), 2000);
      return;
    }
    if (!emailRegex.test(email)) {
      setMsg('Please enter a valid email address');
      setTimeout(() => setMsg(''), 2000);
      return;
    }
    if (password.length < 8) {
      setMsg('Password must be at least 8 characters long');
      setTimeout(() => setMsg(''), 2000);
      return;
    }
    try { 
      const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (response.ok) {
        console.log('Login successful:', data);
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('user', JSON.stringify(data.student));
        setIsLoggedIn(true);
        setRole(data?.student?.role);
        setStudent(data?.student);
        setView('home');
      } else {
        console.error('Login failed:', data);
        setMsg(data?.message);
        setTimeout(() => setMsg(''), 2000);
      }
    } catch (error) { console.error('Error during login:', error); }
  };

  return (
    <form onSubmit={handleSubmit} className='flex w-full flex-col gap-4'>
      <div className='flex gap-3 items-center w-full'>
        <label htmlFor="email" className='block text-sm text-ink font-medium'>Email : </label>
        <input type="email" id="email" placeholder='E.g. john.doe@example.com' className='border border-line outline-none
          text-sm flex-1 rounded-md p-1.5
          ml-auto max-w-60 lg:max-w-80'
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className='flex gap-3 items-center w-full'>
        <label htmlFor="password" className='block text-sm text-ink font-medium'>Password : </label>
        <input type={showPass ? "password" : "text"} id="password" placeholder='Enter your password' className='border border-line outline-none
          text-sm flex-1 rounded-md p-1.5
          ml-auto max-w-60 lg:max-w-80'
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <div className='flex gap-3 items-center w-full'>
        <input type="checkbox" id="showPass" className='cursor-pointer' onChange={() => setShowPass(!showPass)} />
        <label htmlFor="showPass" className='cursor-pointer text-sm text-ink font-medium'>Show Password</label>
      </div>
      <div className='w-full text-crimson h-6 text-sm font-medium'>
        <small>{msg}</small>
      </div>
      <button type='submit' className='bg-oxford cursor-pointer active:scale-90 hover:bg-oxford-dark text-white font-medium text-sm rounded-md py-1.5 px-3 w-full transition-colors mt-5'>Sign In</button>
      <small className='text-xs text-ink-muted'>Don't have an account? <span className='text-oxford cursor-pointer hover:underline' onClick={() => setAuthMethod('signup')}>Sign Up</span></small>
    </form>
  )
}

export default Login;