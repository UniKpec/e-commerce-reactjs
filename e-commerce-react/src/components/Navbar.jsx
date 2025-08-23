
import { useContext,  } from "react";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from "../context/AuthContext";
import './Navbar.css';

const Navbar = () => {
    const { isAuthenticated, userType, logout } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () =>{
        logout();
        navigate('/')
    }


    const isAuthPage = location.pathname === '/musteri-giris' || location.pathname === '/bayi-giris';
    
    const renderGuestClient = () => (
        <>
            <Link to="/ne-okusam" className="nav-links">Bugün Ne Okusam</Link>
            <Link to="/musteri-kayit" className="nav-links">Müşteri Kayıt</Link>
            <Link to="/musteri-giris" className="nav-links">Müşteri Giriş</Link>
            <Link to="/bayi-kayit" className="nav-links">Bayi Kayıt</Link>
            <Link to="/bayi-giris" className="nav-links">Bayi Girişi</Link>
        </>
    );

    const renderCustomerClient = () => (
        <>
            <Link to="/ne-okusam" className="nav-links">Bugün Ne Okusam</Link>
            <Link to="/musteri_sepet" className="nav-links">Sepetim</Link>
            <Link to="/musteri_bilgileri" className="nav-links">Bilgilerim</Link>
            <Link to="/musteri_siparisleri" className="nav-links">Siparişlerim</Link>
            <button onClick={handleLogout} className="logout-btn">Çıkış yap</button>
        </>
    );

    const renderSellerClient = () => (
        <>
            <Link to="/kitap_ekle" className="nav-links">Kitap ekle</Link>
            <button onClick={handleLogout} className="logout-btn" >Çıkış yap</button>
        </>
    );

    const renderNavContent = () => {
        if (isAuthenticated) {
            if (userType === 'musteri') {
                return renderCustomerClient();
            } else if (userType === 'bayi') {
                return renderSellerClient();
            }
        }
        return renderGuestClient();
    };
    
    return (
        <nav className="navbar">
            <div className="navbar-left">
                <Link to="/" className="navbar-marka">KitapBahçe</Link>
            </div>
            {!isAuthPage && (
                <div className="navbar-right">
                    <div className="navbar-auth">
                        {renderNavContent()}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;