import { useState,useEffect, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import './BookDetail.css'


const BookDetail = () => {
    const{id} = useParams()
    const navigate = useNavigate()
    const {isAuthenticated} = useContext(AuthContext);

    const [kitap,setKitap] = useState(null)
    const[yukleniyor,setYukleniyor] = useState(true)
    const[errors,setErrors] = useState(null)


    useEffect(() => {
        const kitapdetaycekme = async () =>{
            try {
                const response = await axios.get(`http://127.0.0.1:8000/api/kitaplar/${id}/`);
                setKitap(response.data.kitap);
                setYukleniyor(false)
            }
            catch(err){
                console.error("Yüklenirken hata gerçekleşti.",err)
                setErrors("Yüklenirken hata oluştu.")
                setYukleniyor(false)
            }
        };
        if(id){
            kitapdetaycekme()
        }
    },[id]) //id triggarlandığında çalış diyorum

    const handleAddCart = async () => {
        if(isAuthenticated){
            try{
                const accessToken = localStorage.getItem("access_token");
                if(!accessToken){
                    alert("Oturum süreciniz dolmuştur. Tekrar giriş yapınız.");
                    navigate("/musteri-kayit")
                    return;
                }

                const sepetVerisi = {
                    kitap:kitap.id,
                    adet :1
                }
                const config = {
                    headers:{
                        'Authorization':`Bearer ${accessToken}`,
                        }
                };
                const response = await axios.post("http://127.0.0.1:8000/api/musteri/sepet_ekleme/",sepetVerisi,config)
                console.log("Sepet API yanıtı:",response.data)
                alert( `${kitap.kitap_ismi} başaralı bir şekilde Sepete eklenmiştir.`)    
            }
            catch (err) {
                console.error("Sepete eklerken hata oluştu:", err.response?.data || err.message);
                if (err.response?.status === 401) {
                    alert("Oturum süreniz dolmuş, lütfen tekrar giriş yapın.");
                    navigate('/musteri-kayit');
                } else {
                    alert("Sepete eklerken bir hata oluştu. Lütfen tekrar deneyin.");
                }
            }
        }else{
            alert("Sepete ürün eklemek için giriş yapmanız lazım.");
            navigate("/musteri-kayit")
        }
    }
    
    
    if (yukleniyor) {
        return <div className="loading-message">Kitap detayları yükleniyor...</div>;
    }

    if (errors) {
        return <div className="error-message">{errors}</div>;
    }

    if (!kitap) {
        return <div className="not-found-message">Kitap bulunamadı.</div>;
    }
    
    return (
        <div className="book-detail-container">
            <div className="book-detail-image">
                <img src={`http://127.0.0.1:8000${kitap.kitap_fotografı}`} alt={kitap.kitap_ismi} />
            </div>
            <div className="book-detail-info">
                <h1>{kitap.kitap_ismi}</h1>
                <p className="author">Yazar: {kitap.kitap_yazar_ismi}</p>
                <p className="description">{kitap.kitap_acıklması}</p>
                <div className="book-meta">
                    <span><b>Tür:</b> {kitap.kitap_turu}</span>
                    <span><b>Yayınlanma Yılı:</b> {new Date(kitap.yayınlama_yılı).toLocaleDateString()}</span>
                    <span><b>Sayfa Sayısı:</b> {kitap.sayfa_sayısı}</span>
                    <span><b>Yayıncı:</b> {kitap.yayinci}</span>
                    <span><b>Stok:</b> {kitap.stok_adedi}</span>
                </div>
                <div className="price-and-action">
                    <span className="price">{kitap.kitap_fiyat} TL</span>
                    <button onClick={handleAddCart} className="btn-add-to-cart">Sepete Ekle</button>
                </div>
            </div>
        </div>
    );
}

export default BookDetail;