import { Route, Routes } from 'react-router-dom'
import './App.css'
import FilmSide from './side/FilmSide'
import HjemmeSide from './side/HjemmeSide'

function App() {
  return (
    <main>
      <Routes>
        <Route path="/" element={<HjemmeSide />} />
        <Route path="/:movie" element={<FilmSide />} />
      </Routes>
    </main>
  )
}

export default App