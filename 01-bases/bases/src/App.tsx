import './App.css'
import reactlogo from './assets/react.svg'
import Counter from './components/Counter'
import Login from './components/Login'
import { AuthProvider } from './context/AuthContext'
function App() {

  return (
    <AuthProvider>
      <div className='flex flex-col justify-center items-center h-svh'>
      <a href='https://reactjs.org/docs/getting-started.html' target='_blank' className='text-2xl underline text-blue-600'>
        <img src={reactlogo} className='w-40 h-40'/>
      </a>
      <h1 className='text-6xl mb-5'>React + typescript</h1>
      <Counter/>
      <Login/>
    </div>
    </AuthProvider>
    
  )
}

export default App
