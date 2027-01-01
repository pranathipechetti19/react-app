import { useState } from 'react'
import Header from './components/Header.jsx'
import { initialRovers } from './assets/data/rovers.js'
import Kpi from './components/kpi.jsx'
import Fleet from './components/Fleet.jsx'
import './App.css'

function App() {
  const [rovers, setRovers] = useState(initialRovers);

  return (
    <>
      <Header></Header>
      <main className='page'>
        <Kpi rovers={rovers}></Kpi>
        <Fleet rovers={rovers}></Fleet>
      </main>
    </>
  )
}

export default App