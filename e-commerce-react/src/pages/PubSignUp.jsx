import React,{ useState } from "react";
import { useNavigate } from "react-router-dom";
import axios  from "axios";
import Swal from 'sweetalert2';
import './SignupPage.css'

const SignupPagePub = () => {
    const [formData,setFormData] = useState({
    
        email:"",
        yayinci_ismi:"",
        password:"",
        password2:"",
    
    })

    const  [errors,setErrors] = useState({})

    const navigate = useNavigate();

    const handleChange = (e) =>{
        const {name,value} = e.target;
        setFormData({...formData, [name]: value});
    }

    const handleSubmit = async(e) => {
        e.preventDefault()

        try{
            const response = await axios.post("http://127.0.0.1:8000/api/yayinci/kayit/",formData)
            console.log(response.data)
            Swal.fire({
                titleText:"ORTAK OLDUK",
                icon:"success",
                text: `Giriş yapmak için kullanılacak kod(unutmayın.): ${response.data.yayincikodu}`,
                draggable: true
            })
            navigate('/')
        }
            
        catch(err){
            if (err.response && err.response.status === 400){
                setErrors(err.response.data)
                console.error('Validasyon hataları:',err.response.data)
            }
            else{
                setErrors({general:'bir hata oluştu. Lütfen tekrar deneyin.'});
                console.error('API hatası',err)
        }

        }
    }

    return(
        <div className="signup-container">
            <h2>ORTAĞIMIZ OLMAYA HAZIR MISINIZ :)</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="yayinci_ismi"
                    placeholder="Yayın Organızın İsmini Giriniz"
                    value={formData.yayinci_ismi}
                    onChange={handleChange}
                    required/>
                    {errors.yayinci_ismi && <div className="error-message">{errors.yayinci_ismi[0]}</div>}
                <input
                    type="email"
                    name="email"
                    placeholder="E-Posta"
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

                <button type="submit">ORTAK OL</button>
            </form>
        </div>
    )
}

export default SignupPagePub

