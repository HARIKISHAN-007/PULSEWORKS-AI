import axios from "axios";
import { apiBaseUrl } from "./config";
let apiUrl=import.meta.env.vite_api_url
const api=axios.create({baseURL: apiBaseUrl})

api.interceptors.request.use((config)=>{
    const token=localStorage.getItem("pulseworksToken")
    if(token) config.headers.Authorization=`Bearer ${token}`
    return config
})

export default api
