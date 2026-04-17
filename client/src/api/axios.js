import axios from 'axios'
const API = axios.create({
    baseURL:"https://mern-ecomm-5ooq.onrender.com"
})
API.interceptors.request.use((req)=>{
    const token=localStorage.getItem("token")
    if(token){
        req.headers.Authorization=`Bearer ${token}`
    }
    return req
})


export default API