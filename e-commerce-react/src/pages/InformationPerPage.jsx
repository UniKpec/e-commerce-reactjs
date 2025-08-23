import { useState,useContext, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import './InformationPerPage.css'

const InformationPerPage = () => {
    const [adresData,setAdresData] = useState({
        ad:'',
        soyad:'',
        sehir:'',
        ilce:'',
        ev_adres:'',
        telefon_numarisi:'',
        kart_numarisi:'',
        cvv:'',
        son_kullanma_tarihi:''
        })
    const [errors,setErrors] =  useState('');
    const accessToken  = localStorage.getItem('access_token');
    const { isAuthenticated } = useContext(AuthContext);
    const config = {
        headers:{
            'Authorization':`Bearer ${accessToken}`
        }
    };
    const navigate  = useNavigate()
    //Get isteğiyle çekicez.
    useEffect(()=>{
        const bilgilericek = async () => {
            try{
                const response = await axios.get("http://127.0.0.1:8000/api/bilgilerim/",config)
                setAdresData(response.data)
                setErrors('')
            }
            catch (err) {
                if (err.response && err.response.status === 404) {
                    setErrors("Kayıtlı adres ve ödeme bilgileriniz bulunmamaktadır.");
                } else {
                setErrors(err.response?.data?.detail || 'Bir hata oluştu.');
            }
}
        };
        if(isAuthenticated){
            bilgilericek()
        }
        else{
            setErrors('Lütfen Giriş yaptıktan sonra deneyiniz.')
            navigate('/musteri-kayıt')
        }
    },[isAuthenticated])


    const handleChange = (e) => {
        const{name,value} = e.target;
        setAdresData({...adresData, [name]:value})
    }

    const handleSubmit = async (e)  => {
        e.preventDefault() //html formun direkt gönderip, DOM'u render etmesini engelliyoruz.

        try{
            await axios.post("http://127.0.0.1:8000/api/bilgilerim/",adresData,config)  
            alert("Başarılı bir şekilde Bilgilerini kaydeldi.")
            setErrors('')            
        }
        catch (err) {
            console.error("Hata:", err.response?.data);
            // Daha detaylı hata mesajı gösteriyoruz.
            if (err.response?.data?.detail) {
                setErrors(err.response.data.detail);
            } else {
                setErrors("Bilgilerinizi kaydederken bir sorun oluştu.");
            }
        }
    }
        return (
        <div className="profile-form-container">
            <h1 className="page-title">Profil Bilgilerim</h1>
            <hr className="divider" />
            
            {errors && <div className="error-message">{errors}</div>}

            <form onSubmit={handleSubmit}>
                <div className="form-section">
                    <h2>Adres Bilgileri</h2>
                    <div className="form-group">
                        <label htmlFor="ad">Adınız</label>
                        <input
                            type="text"
                            id="ad"
                            name="ad"
                            value={adresData.ad}
                            onChange={handleChange}
                            placeholder="Adınız"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="soyad">Soyadınız</label>
                        <input
                            type="text"
                            id="soyad"
                            name="soyad"
                            value={adresData.soyad}
                            onChange={handleChange}
                            placeholder="Soyadınız"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="sehir">Şehir</label>
                        <input
                            type="text"
                            id="sehir"
                            name="sehir"
                            value={adresData.sehir}
                            onChange={handleChange}
                            placeholder="Şehir"
                            required
                        />
                    </div>
                     <div className="form-group">
                        <label htmlFor="ilce">İlçe</label>
                        <input
                            type="text"
                            id="ilce"
                            name="ilce"
                            value={adresData.ilce}
                            onChange={handleChange}
                            placeholder="İlçe"
                            required
                        />
                    </div>
                     <div className="form-group">
                        <label htmlFor="ev_adres">Adres</label>
                        <textarea
                            id="ev_adres"
                            name="ev_adres"
                            value={adresData.ev_adres}
                            onChange={handleChange}
                            placeholder="Ev adresiniz"
                            rows="4"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="telefon_numarisi">Telefon Numarası</label>
                        <input
                            type="text"
                            id="telefon_numarisi"
                            name="telefon_numarisi"
                            value={adresData.telefon_numarisi}
                            onChange={handleChange}
                            placeholder="Örnek:1112223344"
                            required
                        />
                    </div>
                </div>

                <div className="form-section">
                    <h2>Ödeme Bilgileri</h2>
                    <div className="form-group">
                        <label htmlFor="kart_numarisi">Kart Numarası</label>
                        <input
                            type="text"
                            id="kart_numarisi"
                            name="kart_numarisi"
                            value={adresData.kart_numarisi}
                            onChange={handleChange}
                            placeholder="**** **** **** ****(Bosluk bırakmadan giriniz.)"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="cvv">CVV</label>
                        <input
                            type="text"
                            id="cvv"
                            name="cvv"
                            value={adresData.cvv}
                            onChange={handleChange}
                            placeholder="***"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="son_kullanma_tarihi">Son Kullanma Tarihi</label>
                        <input
                            type="date"
                            id="son_kullanma_tarihi"
                            name="son_kullanma_tarihi"
                            value={adresData.son_kullanma_tarihi}
                            onChange={handleChange}
                            placeholder="**/**"
                            required
                        />
                    </div>
                </div>
                <button type="submit" className="submit-button">Bilgileri Kaydet</button>
            </form>
        </div>
    );
}
export default InformationPerPage;