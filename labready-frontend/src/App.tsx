import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { Brief } from './pages/Brief'
import { Setup } from './pages/Setup'
import { Readings } from './pages/Readings'
import { Quiz } from './pages/Quiz'
import { Result } from './pages/Result'

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/experiments/:id" element={<Brief />} />
      <Route path="/experiments/:id/setup" element={<Setup />} />
      <Route path="/experiments/:id/readings" element={<Readings />} />
      <Route path="/experiments/:id/quiz" element={<Quiz />} />
      <Route path="/experiments/:id/result" element={<Result />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App
