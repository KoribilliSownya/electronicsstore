import axios from "axios";

const api = axios.create({
    baseURL: "https://electronics-backend-xyfs.onrender.com"
});

export default api;