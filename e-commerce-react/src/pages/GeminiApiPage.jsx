import { useState,} from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import './GeminiApiPage.css'


const GeminiApiPage  = () => {
    const [question,setQuestion] = useState({
        kitap_yazar: "",
        kitap_turu:"",
        kitap_sayfa:"",
    })
    const [errors,setErrors] = useState('')
    const [answer,setAnswer]= useState([])
    const [yukleniyor,setYukleniyor] = useState(false)

    const handleChange = (e) => {
        const {name, value} = e.target
        setQuestion({...question,[name]:value})
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!question.kitap_sayfa || !question.kitap_turu || !question.kitap_yazar){
            setErrors('Lütfen Tüm alanları doldurunuz.Eksik yer bırakmayın')
            return;
        }
        setYukleniyor(true)
        setAnswer([])
        setErrors('')
        try{
            const response = await axios.post("http://127.0.0.1:8000/api/bugün_ne_okusam/",question)
            setAnswer(response.data)
            console.log(response.data)
        }
        catch(err){
            console.err("Öneriler alırken sıkıntı oluştu",err)
            setErrors('Önerileri alırken sıkıntı oluştu, Lütfen tekrar deneyiniz.')
        }
        finally{
            setYukleniyor(false)
        }
    }
    return (
        <div className="book-recommendation-container">
            <h2 className="title">Yapay Zeka Kitap Önerisi</h2>
            <form onSubmit={handleSubmit} className="form-container">
                <div className="form-group">
                    <label htmlFor="kitap_turu">Kitap Türü:</label>
                    <input
                        type="text"
                        id="kitap_turu"
                        name="kitap_turu"
                        value={question.kitap_turu}
                        onChange={handleChange}
                        placeholder="Örnek: Bilim Kurgu"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="kitap_yazar">Yazar Tarzı:</label>
                    <input
                        type="text"
                        id="kitap_yazar"
                        name="kitap_yazar"
                        value={question.kitap_yazar}
                        onChange={handleChange}
                        placeholder="Örnek: Ahmet Ümit"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="kitap_sayfa">Sayfa Sayısı (Yaklaşık):</label>
                    <input
                        type="number"
                        id="kitap_sayfa"
                        name="kitap_sayfa"
                        value={question.kitap_sayfa}
                        onChange={handleChange}
                        placeholder="Örnek: 300"
                    />
                </div>
                <button type="submit" className="submit-button" disabled={yukleniyor}>
                    {yukleniyor ? 'Öneriler Yükleniyor...' : 'Öneri Al'}
                </button>
            </form>

            {/* Hata mesajını göster */}
            {errors && <div className="error-message">{errors}</div>}

            {/* Yüklenme durumunu göster */}
            {yukleniyor && !errors && <div className="loading-message">Kitap önerileri oluşturuluyor...</div>}

            {/* Önerileri liste olarak göster */}
            {answer.length > 0 && (
                <div className="öneri-listesi">
                    <h3>Sizin İçin Öneriler:</h3>
                    {answer.map((öneri, index) => (
                        <div key={index} className="öneri-kart">
                            <h4>{öneri.book_title}</h4>
                            <p>{öneri.book_description}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default GeminiApiPage;