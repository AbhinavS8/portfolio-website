import { useState } from 'react'
import './App.css'
import NavPanel from './components/NavPanel'
import { pages } from './data/pages'

function App() {
  const [count, setCount] = useState(0)

  return (

    <main className="cockpit">
      {pages.map((page) => (
        <NavPanel
          key={page.id}        
          title={page.title}   
          pos={page.pos}
        />
      ))}
    </main>
  )
}

export default App
