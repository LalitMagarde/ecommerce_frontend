import axios from "axios";
const instance = axios.create({
    baseURL: "https://ecommer-backend-2.onrender.com/",
});

export default instance;
