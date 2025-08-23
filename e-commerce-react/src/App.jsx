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
import CartListPage from './pages/CartListPage'
import InformationPerPage from './pages/InformationPerPage'
import OrderPage from './pages/OrderPage'
import OrderDetailPage from './pages/OrderDetailPage'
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
        <Route path='/musteri_sepet' element={<CartListPage />}></Route>
        <Route path='/musteri_bilgileri' element={<InformationPerPage />}></Route>
        <Route path='/musteri_siparisleri' element={<OrderPage />}></Route>
        <Route path='/musteri_siparisleri/:siparis_id' element={<OrderDetailPage />} ></Route>
      </Routes>
    </Router>
  )
}

export default App
