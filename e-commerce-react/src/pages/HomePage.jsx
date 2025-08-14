import React,{ useState, useEffect} from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import './HomePage.css'
import Swal from 'sweetalert2';

const HomaPage = () => {
    const [kitaplar,setKitaplar] = useState([]);
    const [filtreAyarlar,setFiltreAyarlar] = useState({
        siralama:"",
        kitap_turu:""
    })

    const kitapTurleri = [
        "Roman", "Hikaye", "Deneme", "Şiir", "Bilim", "Çizgi roman", "Ekonomi", "Felsefe"
    ];

    useEffect(()=>{
        const kitaplarCek = async () =>{
            try{
                const response = await axios.get("http://127.0.0.1:8000/api/kitaplar/")
                setKitaplar(response.data)
            }
            catch(error){
                console.error("Kitapları API'den çekerken hata oluştu.",error)
            }
        };
        kitaplarCek()
    },[])//mount zamanında yapacak sadece

    const filtreUygulama = async () => {
        try{
            const params = new URLSearchParams()
            if (filtreAyarlar.kitap_turu){
                params.append('kitap_turu',filtreAyarlar.kitap_turu)
            }
            if (filtreAyarlar.siralama){
                params.append('siralama',filtreAyarlar.siralama)
            }
            const response = await axios.get('http://127.0.0.1:8000/api/kitap/filtreleme/', {params})
            setKitaplar(response.data);
        }
        catch(error){
            console.error("kitaplar yüklenemedi hata oluştu.",error)
        }
    }

    useEffect(()=>{
        filtreUygulama();
    },[filtreAyarlar]) //her sıralamaya istek attığımızda çalışacak.

    const filtreDegisikligi = (e) =>{
        const {name,value} = e.target;
        setFiltreAyarlar((prev)=>({
            ...prev,[name] : value
        }));
    };
    return (
        <div className="home-page-container">
            <aside className="filtre-paneli" style={{ backgroundColor: "#e0e0e0", border: "1px solid #e0e0e0", borderRadius: "20px" }}>
                <h3 style={{ textAlign: "center" }}>Filtreler</h3>
                <div className="filtre-grubu">
                    <h4>Fiyat</h4>
                    <select name="siralama" onChange={filtreDegisikligi} value={filtreAyarlar.siralama}>
                        <option value="">Sıralama Seçiniz</option>
                        <option value="fiyat_asc">En Ucuzdan En Pahalıya</option>
                        <option value="fiyat_desc">En Pahalıdan En Ucuza</option>
                    </select>
                </div>
                <div className="filtre-grubu">
                    <h4>Kitap Türü</h4>
                    <select name="kitap_turu" onChange={filtreDegisikligi} value={filtreAyarlar.kitap_turu}>
                        <option value="">Tüm Türler</option>
                        {kitapTurleri.map(tur => (
                            <option key={tur} value={tur.toUpperCase()}>
                                {tur}
                            </option>
                        ))}
                    </select>
                </div>
            </aside>
            <main className="kitap-listesi">
                {kitaplar.length > 0 ? (
                    kitaplar.map(kitap => (
                        <Link to={`/kitaplar/${kitap.id}`} key={kitap.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                            <div className="kitap-kart">
                                <img src={`http://127.0.0.1:8000${kitap.kitap_fotografı}`} alt={kitap.kitap_ismi} />
                                <div className="kitap-detay">
                                    <h4>{kitap.kitap_ismi}</h4>
                                    <p>Yazar: {kitap.kitap_yazar_ismi}</p>
                                    <p>
                                        Kitap Türü: {kitap.kitap_turu}
                                    </p>
                                    <p className="fiyat">{kitap.kitap_fiyat} TL</p>
                                </div>
                            </div>
                        </Link>
                    ))
                ) : (
                    <p>Gösterilecek kitap bulunamadı.</p>
                )}
            </main>
        </div>
    );
}   

export default HomaPage;