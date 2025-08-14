import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import './LoginPubPage.css'


const LoginPubPage = ()=> {
    const [formData,setFormData] = useState({
        yayinci_kodu:'',
        password:''
    })

    const [errors,setErrors]= useState();
    const navigate = useNavigate()
    const { login } = useContext(AuthContext);


    const handleChange = (e) => {
        const {name, value} = e.target
        setFormData({...formData, [name]: value})
    }

    const handleSubmit = async (e) => {
        e.preventDefault()


        try{
            const response = await axios.post("http://127.0.0.1:8000/api/yayinci/giris/",formData)
            console.log(response.data)

            const {access,refresh} = response.data
            login(access, refresh , 'bayi')

            navigate('/kitap_ekle')
        }
        catch (err) {
    // Hata nesnesinde `response` objesi var mı diye kontrol et
            if (err.response) {
                console.error("Giriş hatası:", err.response.data);
        // Hata objesinden gelen mesajı al
                setErrors(err.response.data.detail || 'Yayıncı kodu veya şifre hatalı.');
            }else {
            // Eğer `response` objesi yoksa, genel bir hata mesajı göster
                console.error("Ağ hatası veya sunucuya ulaşılamadı:", err);
                setErrors('Sunucuya ulaşılamıyor. Lütfen daha sonra tekrar deneyin.');
    }
}
    }

    return (
        <div className="login-container">
            <h2>Bayi Giriş</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="yayinci_kodu"
                    placeholder="Yayıncı Kodu"
                    value={formData.yayinci_kodu}
                    onChange={handleChange}
                    required
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Şifre"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />
                <button type="submit">Giriş Yap</button>
            </form>
            {errors && <p className="error-message">{errors}</p>}
        </div>
    );
}

export default LoginPubPage;