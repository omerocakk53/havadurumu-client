import axios from 'axios';

const axiosClient = axios.create({
    // Backend sunucumuzun adresi
    baseURL: 'http://localhost:3000/api', 
    
    // İstek 10 saniye içinde cevap vermezse iptal et (Sonsuz döngüye girmesin)
    timeout: 10000,
    
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    }
});

export default axiosClient;