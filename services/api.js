// Configuração centralizada das chamadas ao backend
import axios from "axios";



const api = axios.create({

  baseURL:

    window.location.hostname === "localhost"

      ? "http://localhost:3000"

      : "http://192.168.1.124:3000"

});



export default api;