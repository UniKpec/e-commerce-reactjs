import { useState,useEffect,useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import "./CartListPage.css"


const CartListPage = () => {
    const [cart,setCart] = useState([])
    const { isAuthenticated } = useContext(AuthContext)
    const accessToken = localStorage.getItem('access_token')
    useEffect(() => {
            const sepetListele = async () =>{
            try{
                const config = {
                    headers: {
                        'Authorization': `Bearer ${accessToken}`
                    }
                }
                const response = await axios.get("http://127.0.0.1:8000/api/musteri/sepet_liste/",config)
                setCart(response.data)
                
            }
            catch(err){
                console.error("Verileri çekerken bir hata oluşut",err.response.data)
            }
    };
    if (isAuthenticated){
        sepetListele()
    }
    else{
        setCart([])
    } 
    },[isAuthenticated]) //mount zamanında veriyi çek diyoruz. kullanacı doğrulanmışsa veriyi çek diyoruz.

    const handleDelete = async (kitapID) => {
        try{
            const config = {
                headers: {
                    'Authorization': `Bearer ${accessToken}`
                }
            }
            await axios.delete(`http://127.0.0.1:8000/api/musteri/sepetten_kitap_sil/${kitapID}/`,config)
            setCart(cart => cart.filter(item=> item.kitap.id !== kitapID));
            alert(`Kitap başarılı bir şekilde sepetten silinmişitir.`)
        }
        catch(err){
            console.error("Silme işleminde sıkıntı yaşandı",err.response?.data || err.message);
            alert('silinirken bir hata oluştu.')
        }   
    }

    const handleBuy = async () => {
        try {
            const config = {
                headers: { 'Authorization': `Bearer ${accessToken}` }
            };
            
            // Backend'e boş bir obje gönderiyoruz, çünkü sepet bilgisi zaten token üzerinden biliniyor.
            const response = await axios.post("http://127.0.0.1:8000/api/musteri/satin_al/",null, config);

            // Sadece başarılı cevap gelirse sepeti temizle
            if (response.status === 200 || response.status === 201) {
                alert(response.data.mesaj || 'Siparişiniz başarıyla oluşturuldu!');
                setCart([]); // Sepeti temizle
            }

        } catch (err) {
            // Backend'den gelen spesifik hata mesajını kullanıcıya göster
            const errorMessage = err.response?.data?.mesaj || err.response?.data?.detail || "Satın alma işleminde bir hata oluştu.";
            console.error(err.response?.data || err.message);
            alert(errorMessage);
        }}
    


    const totalCart = ()=>{
        return cart.reduce((total,item) => total + item.kitap.kitap_fiyat * item.adet,0)
    };
    
    return (
        <div className="cart-container">
            <h1 className="page-title">Sepetin</h1>
            <hr className="page-divider" />

            {cart === null && (
                <div className="status-message loading-message">
                    Sepet verileri yükleniyor...
                </div>
            )}

            {cart?.length === 0 && (
                <div className="status-message empty-cart-message">
                    Sepetinde henüz ürün bulunmuyor.
                </div>
            )}
            
            {cart?.length > 0 && (
                <>
                    <ul className="cart-items-list">
                        {cart.map(item => (
                            <li key={item.id} className="cart-item">
                                {/* Resim için kitap_fotografı alanını kullan */}
                                <img src={item.kitap.kitap_fotografı} alt={item.kitap.kitap_ismi} className="cart-item-image" />
                                <div className="cart-item-info">
                                    {/* Başlık için kitap_ismi alanını kullan */}
                                    <h2 className="cart-item-title">{item.kitap.kitap_ismi}</h2>
                                    <p className="cart-item-quantity">Adet: <span>{item.adet}</span></p>
                                </div>
                                <div className="cart-item-price-container">
                                    {/* Fiyat için kitap_fiyat alanını kullan */}
                                    <p className="cart-item-price">{item.kitap.kitap_fiyat * item.adet} TL</p>
                                    <p className="cart-item-unit-price">({item.kitap.kitap_fiyat} TL/adet)</p>
                                </div>
                                <button 
                                className="delete-button"
                                     onClick={() => handleDelete(item.kitap.id)}>
                                        &times;
                                     </button>
                                     
                            </li>
                        ))}
                    </ul>

                    <div className="cart-summary">
                        <div className="cart-total">
                            <span>Toplam Tutar:</span>
                            <span className="total-amount">{totalCart()} TL</span>
                        </div>
                        <button 
                            className="purchase-button"
                            onClick={handleBuy}
                        >
                            Satın Al
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
export default CartListPage;