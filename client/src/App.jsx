import { Routes, Route } from 'react-router-dom'
import Navbar       from './components/Navbar'
import Dashboard    from './pages/Dashboard'
import Skills       from './pages/Skills'
import Salaries     from './pages/Salaries'
import GapAnalyzer  from './pages/GapAnalyzer'

export default function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      <Navbar />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <Routes>
          <Route path="/"          element={<Dashboard />} />
          <Route path="/skills"    element={<Skills />} />
          <Route path="/salaries"  element={<Salaries />} />
          <Route path="/gap"       element={<GapAnalyzer />} />
        </Routes>
      </div>
    </div>
  )
}