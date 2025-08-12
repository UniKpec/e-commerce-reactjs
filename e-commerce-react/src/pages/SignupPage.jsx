import React,{useState} from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import './SignupPage.css'

const SignupPage = () =>{
    const [formData,setFormData] = useState({
        username:'',
        email:'',
        password :'',
        password2:'' }
    )

    const [errors,setErrors] = useState({});

    const navigate = useNavigate();

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData({...formData, [name]: value});
    };

    const handleSubmit  = async(action) =>{
        action.preventDefault() //sayfayı yenileme sanal dom değiştirme.
        try{
            const response = await axios.post("http://127.0.0.1:8000/api/kayit/",formData)
            console.log('kayıt başarılı',response.data);
            alert('kayıt işleminiz başarıyla tamamlandı.')
            navigate('/musteri-giris')
        }
        catch(err) {
            if (err.response && err.response.status === 400){
                setErrors(err.response.data)
                console.error('Validasyonlar Hataları:', err.response.data);
            }else{
                setErrors({general:'bir hata oluştu. Lütfen tekrar deneyin.'});
                console.error('API hatası',err)
            }
        }
    }
    return (
    <div className="signup-container">
      <h2>KitapBahçe PLATFORMUNA HOŞ GELDİNİZ!</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Kullanıcı Adı"
          value={formData.username}
          onChange={handleChange}
          required
        />
        {errors.username && <div className="error-message">{errors.username[0]}</div>}

        <input
          type="email"
          name="email"
          placeholder="E-posta"
          value={formData.email}
          onChange={handleChange}
          required
        />
        {errors.email && <div className="error-message">{errors.email[0]}</div>}

        <input
          type="password"
          name="password"
          placeholder="Şifre"
          value={formData.password}
          onChange={handleChange}
          required
        />
        {errors.password && <div className="error-message">{errors.password[0]}</div>}
        
        <input
          type="password"
          name="password2"
          placeholder="Şifre (Tekrar)"
          value={formData.password2}
          onChange={handleChange}
          required
        />
        {errors.password2 && <div className="error-message">{errors.password2[0]}</div>}

        {errors.non_field_errors && <div className="error-message">{errors.non_field_errors[0]}</div>}
        {errors.general && <div className="error-message">{errors.general}</div>}

        <button type="submit">Kayıt Ol</button>
      </form>
    </div>
  );
}

export default SignupPage;