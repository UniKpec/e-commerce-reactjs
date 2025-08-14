import { BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import './App.css'
import SignupPage from './pages/SignupPage'
import SignupPagePub from './pages/PubSignUp'
import HomaPage from './pages/HomePage'
import AddBookPub from './pages/AddBookPub'
import LoginPubPage from './pages/LoginPubPage'
import LoginClientPage from './pages/LogınClientPage'
import BookDetail from './pages/BookDetail'
import GeminiApiPage from './pages/GeminiApiPage'
function App() {

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="" element={<HomaPage />}></Route>
        <Route path="/ne-okusam" element={<GeminiApiPage />}></Route>
        <Route path="/musteri-giris" element={<LoginClientPage />}></Route>
        <Route path="/musteri-kayit" element={<SignupPage />}></Route>
        <Route path="/bayi-kayit" element={<SignupPagePub />}></Route>
        <Route path='/bayi-giris' element={<LoginPubPage />}></Route>
        <Route path="/kitap_ekle" element={<AddBookPub />}></Route>
        <Route path='/kitaplar/:id' element={<BookDetail />}></Route>
      </Routes>
    </Router>
  )
}

export default App
