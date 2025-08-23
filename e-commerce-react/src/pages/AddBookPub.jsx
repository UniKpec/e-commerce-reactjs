import axios from "axios";
import { useState,useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

import './AddBookPub.css'


const AddBookPub = ()=> {
    const [formData,setFormData] = useState({
        kitap_ismi :"",
        kitap_isbn: "",
        kitap_yazar_ismi:"",
        kitap_açıklaması:"",
        kitap_fotografı:null,
        yayınlanma_yılı:"",
        sayfa_sayısı:"",
        kitap_turu:"",
        kitap_fiyat:"",
        stok_adedi:"",
        satısta_mı:true
    })

    const [errors,setErrors] = useState({})
    const navigate = useNavigate()
    const isAuthenticated = useContext(AuthContext)


    const kitapTuruSecenekleri = [
        "Roman", "Hikaye", "Deneme", "Şiir", "Bilim", "Çizgi roman", "Ekonomi", "Felsefe"
    ];

    const handleChange = (e) => {
        const {name,value, type, files, checked} = e.target
        if(type === 'file'){
            setFormData({...formData,[name]:files[0]});
        }
        else if (type === checked ){
            setFormData({...formData,[name]:checked})
        }
        else{
        setFormData({...formData,[name]:value})
        }
    }

    const accessToken = localStorage.getItem('access_token')
    if(!accessToken){
        console.log("Access token alınamadı.")
        navigate('/')
    }

    const handleSubmit = async (action) => {
        action.preventDefault()
        setErrors({})

        //sadece metinler olsa data diye nesne oluşturmayacağız. resim dosyası olduğu için json çeviremiyor o yüzden bu işlemleri yapıyoruz.
        const data = new FormData(); //axios kütüphanesi.
        for(const key in formData){
            if(formData[key] !== null){
                if(key === 'satısta_mı'){
                    data.append(key, formData[key] ? 'true' : 'false')
                }else{
                    data.append(key, formData[key])
                }
            }
        }
        if(!isAuthenticated){
            setErrors('Lütfen Giriş yapınız')
            setFormData({})
            return;
        }
        try{
            const config = {
                headers:{
                    'Authorization': `Bearer ${accessToken}`,   
                    'Content-Type': 'multipart/form-data'
                }
            }
            const response= await axios.post(
                "http://127.0.0.1:8000/api/yayinci/kitap_ekleme/",data, config
        )
            console.log(response.data)
            navigate("/")
        }
        catch(err){
            if(err.response && err.response.status ===
                400){
            console.error("Validasyon hatası:",err.response.data)
            }
            else{
                console.error("sunucu hatası",err)
            }
        }
    }

    return (
    <div className="addbookpub-container">
            <h2>Yeni Kitap Ekle</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="kitap_ismi" placeholder="Kitap İsmini Giriniz." value={formData.kitap_ismi} onChange={handleChange} required />
                {errors.kitap_ismi && <div className="error-message">{errors.kitap_ismi[0]}</div>}

                <input type="text" name="kitap_isbn" placeholder="Kitap ISBN Giriniz." value={formData.kitap_isbn} onChange={handleChange} required />
                {errors.kitap_isbn && <div className="error-message">{errors.kitap_isbn[0]}</div>}

                <input type="text" name="kitap_yazar_ismi" placeholder="Yazarın İsmini giriniz." value={formData.kitap_yazar_ismi} onChange={handleChange} required />
                {errors.kitap_yazar_ismi && <div className="error-message">{errors.kitap_yazar_ismi[0]}</div>}
                
                <textarea 
                    name="kitap_acıklması" 
                    placeholder="Kitap Açıklamasını giriniz." 
                    value={formData.kitap_acıklması} 
                    onChange={handleChange} 
                    rows="5"
                    required>
                </textarea>
                {errors.kitap_acıklması && <div className="error-message">{errors.kitap_acıklması[0]}</div>}

                <input 
                    type="file" 
                    name="kitap_fotografı" 
                    onChange={handleChange} 
                    accept="image/*" 
                    required/>
                {errors.kitap_fotografı && <div className="error-message">{errors.kitap_fotografı[0]}</div>}


                <input 
                    type="date" 
                    name="yayınlama_yılı" 
                    value={formData.yayınlama_yılı} 
                    onChange={handleChange} 
                    required/>
                {errors.yayınlama_yılı && <div className="error-message">{errors.yayınlama_yılı[0]}</div>}

                <input 
                    type="number" 
                    name="sayfa_sayısı" 
                    placeholder="Sayfa Sayısını Giriniz." 
                    value={formData.sayfa_sayısı} 
                    onChange={handleChange} 
                    required/>
                {errors.sayfa_sayısı && <div className="error-message">{errors.sayfa_sayısı[0]}</div>}


                <select name="kitap_turu" value={formData.kitap_turu} onChange={handleChange} required>
                    <option value="">Kitap Türü Seçiniz</option>
                    {kitapTuruSecenekleri.map(tur => (
                        <option key={tur} value={tur.toUpperCase()}>{tur}</option>
                    ))}
                </select>
                {errors.kitap_turu && <div className="error-message">{errors.kitap_turu[0]}</div>}

                
                <input 
                    type="number" 
                    name="kitap_fiyat" 
                    placeholder="Fiyatı giriniz." 
                    value={formData.kitap_fiyat} 
                    onChange={handleChange} 
                    required
                    step="0.01"/> 
                {errors.kitap_fiyat && <div className="error-message">{errors.kitap_fiyat[0]}</div>}


                <input 
                    type="number" 
                    name="stok_adedi" 
                    placeholder="Stok Adedini giriniz." 
                    value={formData.stok_adedi} 
                    onChange={handleChange} 
                    required/>
                {errors.stok_adedi && <div className="error-message">{errors.stok_adedi[0]}</div>}


                <div className="checkbox-container">
                    <label>
                        <input
                            type="checkbox"
                            name="satısta_mı"
                            checked={formData.satısta_mı}
                            onChange={handleChange}
                        />
                        Satışta mı?
                    </label>
                </div>

                <button type="submit">Kitap Ekle</button>
                {errors.non_field_errors && <div className="error-message">{errors.non_field_errors[0]}</div>}
            </form>
        </div>
    );
};



export default AddBookPub;