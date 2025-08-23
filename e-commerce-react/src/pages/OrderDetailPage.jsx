import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import './OrderDetailPage.css'

const OrderDetailPage = () => {
    const [order,setOrders] = useState(null)
    const [errors,setErrors] = useState('')
    const [yukleniyor,setYukleniyor] = useState(true)
    const { siparis_id }  =useParams()
    const {isAuthenticated} = useContext(AuthContext)
    const accessToken = localStorage.getItem('access_token')


    useEffect(()=>{
        const siparisDetayıcek = async () => {

            if(!isAuthenticated){
                setErrors("Lütfen giriş yapınız.")
                setYukleniyor(false)
                setOrders([])
                return;
            }
            try{
                const config = {
                    headers: {
                        'Authorization': `Bearer ${accessToken}`
                    }
                }

                const response = await axios.get(`http://127.0.0.1:8000/api/siparis_detay/${siparis_id}/`,config)
                setOrders(response.data)
                setYukleniyor(false) 
                setErrors('')
                }
            catch(err){
                setErrors(err.response?.data?.detail || 'sipariş detayları yüklenirken birkaç kata oluştu.')
                setYukleniyor(false)
            }
        }
        siparisDetayıcek()
    },[siparis_id,isAuthenticated,accessToken])
    return (
        <div>
        {yukleniyor && (
            <p className="status-message">
                Sipariş Detaylarınız Yükleniyor....
            </p>
        )}
        {errors && !yukleniyor && (
            <p className="error-message">
                {errors}
            </p>
        )}
        {!order && !errors && !yukleniyor && (
            <p className="status-message">
                SiparişLeriniz Bulunmamaktadır.
            </p>
        )}

        {order && !errors && !yukleniyor && (
            <ul className="order-list">
                {order.detaylar.map((siparis) =>(
                    <li key={siparis.kitap_adi} className="detail-item">
                    <img src={siparis.kitap_fotografı} alt={siparis_id}></img>
                    <p>Kitap: <strong>{siparis.kitap_adi}</strong></p>
                    <p>Adet: <strong>{siparis.adet}</strong></p>
                    <p>Fiyat: <strong>{siparis.fiyat} TL</strong></p>
                    </li>
                ))}
            </ul>
        )}
    </div>
    )
};

export default OrderDetailPage;

