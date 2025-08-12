import { BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import './App.css'
import SignupPage from './pages/SignupPage'
import SignupPagePub from './pages/PubSignUp'
function App() {

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/"></Route>
        <Route path="/ne-okusam"></Route>
        <Route path="/musteri-giris" element={<SignupPage />}></Route>
        <Route path="/bayi-giris" element={<SignupPagePub />}></Route>
      </Routes>
    </Router>
  )
}

export default App
