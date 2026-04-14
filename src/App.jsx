import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Dashboard from './Redux/Store/Dashboard/Dashboard'
import DashboardLogin from './Redux/Store/Dashboard/DashboardLogin'

function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route  path='/' element={<DashboardLogin />}/>
      <Route  path='/dashboard' element={<Dashboard />}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
