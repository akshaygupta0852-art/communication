import { useState } from "react"
import Login from "../components/auth/Login";
import Signup from "../components/auth/Signup";
import { useData } from "../context/Data.context";
const Auth = ({ setView }) => {
  const [authMethod, setAuthMethod] = useState('signup');
  const actionsBtn = [
    {
      label : 'Sign Up',
      type : 'signup',
      fnc : function(){
        setAuthMethod('signup')
      }
    },{
      label : 'Sign In',
      type : 'signin',
      fnc : function(){
        setAuthMethod('signin')
      }
    }
  ]

  return (
    <main className="flex justify-center items-center h-dynamic w-full bg-(--color-canvas)">
      <section className="bg-surface flex items-center gap-3 flex-col px-7 py-10 h-9/10 shadow-xl lg:w-1/3 w-9/10 ">
        <div className="flex bg-surface-muted px-1.5 py-1 w-full gap-2 shrink-0 h-10">
          {actionsBtn.map((b, idx)=>{
            return <button key={idx} type="buttton" className={`cursor-pointer rounded-md font-sans ${authMethod === b.type ? 'bg-oxford text-white' : 'bg-transparent hover:text-ink hover:bg-paper'} transition-colors font-bold text-sm text-ink-muted w-1/2`} onClick={b.fnc}>{b.label}</button>
          })}
        </div>
        <div className="flex flex-col mt-2 items-center">
          <h1 className="text-lg lg:text-2xl text-center tracking-tight text-oxford">{authMethod === 'signup' ? 'Joining The Communication Club?' : 'Welcome Back To The Club!'}</h1>
          <p className="text-xs text-ink-muted">{authMethod === 'signup' ? 'Sign up to join the Communication Club' : 'Sign in to access your account'}</p>
        </div>
        <article className='w-full mt-3'>
          {authMethod === 'signin' ? <Login setAuthMethod={setAuthMethod} setView={setView} /> : <Signup setAuthMethod={setAuthMethod} setView={setView} />}
        </article>
      </section>
    </main>
  )
}

export default Auth