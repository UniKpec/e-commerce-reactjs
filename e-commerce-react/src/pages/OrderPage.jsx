import { useState,useEffect, useContext} from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import './OrderPage.css'
import { Link } from "react-router-dom";

const OrderPage = () => {
    const[order,setOrder] = useState([])
    const[yukleniyor,setYukleniyor] = useState(true)
    const[errors,setErrors] = useState('');
    const accessToken = localStorage.getItem('access_token')
    const { isAuthenticated } = useContext(AuthContext)

    useEffect(() => {
        const siparisleriCek = async () => {
            if (!isAuthenticated) {
                setErrors('Siparişlerinizi görüntülemek için lütfen giriş yapın.');
                setYukleniyor(false);
                setOrder([]);
                return;
            }

            try {
                const config = {
                    headers: {
                        'Authorization': `Bearer ${accessToken}`
                    }
                };
                const response = await axios.get("http://127.0.0.1:8000/api/siparislerim/", config);
                setOrder(response.data);
                setYukleniyor(false);
                setErrors('');
            } catch (err) {
                setErrors(err.response?.data?.detail || 'Siparişler yüklenirken bir hata oluştu.');
                setYukleniyor(false);
                setOrder([]);
            }
        };

        siparisleriCek();
    }, [isAuthenticated, accessToken]);

    return (
        <div className="order-container">
            <h1> 
                Siparişlerim
            </h1>
            <hr />
            {yukleniyor && (
                <p className="status-message">Siparişleriniz Yükleniyor...</p>
            )}

            {errors && !yukleniyor && (
                <p className="error-message">
                    {errors}
                </p>
            )}
            {order.length === 0 && !yukleniyor && !errors && (
                <p className="status-message">Siparişiniz Bulunmamaktadır.</p>
            )}
            {order.length > 0 && !yukleniyor && (
                <ul className="order-list">
                    {order.map((siparis) =>(
                        <li key={siparis.id} className="order-item">
                        <Link to={`/musteri_siparisleri/${siparis.id}`}>
                            <p>Sıparis ID: <strong>{siparis.id}</strong></p>
                            <p>Tarih: <strong>{new Date(siparis.siparis_tarihi).toLocaleDateString()}</strong></p>
                            <p>Toplam Tutar: <strong>{siparis.toplam_tutar} TL</strong></p>
                        </Link>
                        </li>
                        
                    ))}
                </ul>
            )}
        </div>
    )
}

export default OrderPage;